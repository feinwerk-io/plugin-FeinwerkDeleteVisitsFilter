/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/**
 * Feinwerk Delete Visits Filter: the delete button at a visit in Matomo's Visits Log (VisitorLog/DeleteButton.php
 * renders it for super users when the plugin's setting is on). A click asks for a confirmation in Matomo's dialog,
 * then deletes this one visit through the plugin's API (FeinwerkDeleteVisitsFilter.deleteVisit). The row stays, dimmed
 * and marked as deleted, until the Visits Log is loaded again. One listener for the whole page, so rows the Visits Log
 * loads later work too.
 */
(function () {
    'use strict';

    if (window.fwdvfVisitorLog) {
        return; // the file runs once, also if a page includes it twice
    }
    window.fwdvfVisitorLog = 1;

    var DIALOG_FOCUS = '.modal.open .modal-footer a:last-child';

    // Never inside a Widgetize embed: the server renders no buttons there, also not for later pages of the Visits Log
    var EMBEDDED = /[?&]module=Widgetize(&|$)/.test(window.location.search);
    if (EMBEDDED) {
        var style = document.createElement('style');
        style.textContent = '.fwdvf-vl{display:none!important}';
        document.head.appendChild(style);
        return;
    }

    function texts() {
        var holders = document.querySelectorAll('.fwdvf-vl-texts');
        var holder = holders.length ? holders[holders.length - 1] : null;
        return holder ? holder.dataset : {};
    }

    function escapeHtml(text) {
        var div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function notify(message, context) {
        var store = window.CoreHome && window.CoreHome.NotificationsStore;
        if (store && typeof store.show === 'function') {
            store.show({ message: escapeHtml(message), context: context, id: 'fwdvf-visitorlog', type: 'transient' });
        } else {
            window.alert(message);
        }
    }

    /** Puts a value into a text's %1$s as it is ("$" in a website name or an error stays as written). */
    function fill(text, value) {
        return text.replace('%1$s', function () {
            return value;
        });
    }

    function element(tag, className, text) {
        var node = document.createElement(tag);
        if (className) {
            node.className = className;
        }
        if (text) {
            node.textContent = text;
        }
        return node;
    }

    function confirmBox(t, visitText) {
        var box = element('div', 'ui-confirm fwdvf-dialog fwdvf-confirm fwdvf-vl-confirm');
        box.appendChild(element('h2', '', t.confirmTitle || ''));
        box.appendChild(element('p', '', visitText));
        box.appendChild(element('p', '', t.irreversible || ''));
        // Matomo's order: the action first, Cancel last and focused
        var yes = element('input');
        yes.type = 'button';
        yes.setAttribute('role', 'validation');
        yes.value = t.deleteNow || '';
        var no = element('input');
        no.type = 'button';
        no.setAttribute('role', 'no');
        no.value = t.cancel || '';
        box.appendChild(yes);
        box.appendChild(no);
        return box;
    }

    function closeDialog(box) {
        var $modal = window.$(box).closest('.modal');
        if ($modal.length && typeof $modal.modal === 'function') {
            $modal.modal('close');
        }
    }

    /** Replaces the button by a short note that takes the focus, so keyboard users stay at the row. */
    function replaceButton(button, text) {
        var note = element('span', 'fwdvf-vl-done', text);
        note.tabIndex = -1;
        button.parentNode.replaceChild(note, button);
        note.focus();
        return note;
    }

    /**
     * A deleted visit collapses to one line that names it ("Deleted: Visit on ..."), in the row's place, so the list
     * keeps its order and the outcome stays readable. It takes the focus.
     */
    function markDeleted(target, button, t) {
        var line = element('div', 'fwdvf-vl-gone', fill(t.deletedLine || '%1$s', button.dataset.visit || ''));
        line.setAttribute('role', 'status');
        line.tabIndex = -1;
        var row = target.closest('.card');
        if (row) {
            row.classList.add('fwdvf-vl-deleted');
            row.insertBefore(line, row.firstChild);
        } else {
            target.parentNode.replaceChild(line, target);
        }
        line.focus();
    }

    /** A failure is written next to the button, where the user acted (a notification at the top may be out of view). */
    function showRowError(button, message) {
        var holder = button.parentNode;
        var old = holder ? holder.querySelector('.fwdvf-vl-error') : null;
        if (old) {
            old.parentNode.removeChild(old);
        }
        if (holder) {
            var line = element('span', 'fwdvf-vl-error', message);
            line.setAttribute('role', 'alert');
            holder.insertBefore(line, button);
        }
    }

    function errorText(error, t) {
        var text = error && error.message ? error.message : (typeof error === 'string' ? error : '');
        if (!text) {
            return t.requestFailed || text;
        }
        // Matomo's API sends its error messages HTML-encoded; they are shown as text
        return window.piwikHelper && typeof window.piwikHelper.htmlDecode === 'function'
            ? window.piwikHelper.htmlDecode(text)
            : text;
    }

    /**
     * An API request with all parameters in the body. AjaxHelper stays silent for good on a request that lost its
     * connection (status 0); it is given up after a second, when a page the user is leaving is gone. A request that
     * Matomo itself ends (abort, on a change to another report) stays without an answer, its row is gone.
     */
    function request(Ajax, method, params) {
        var helper = new Ajax();
        helper.setFormat('json');
        helper.addParams({ module: 'API', format: 'json', method: 'FeinwerkDeleteVisitsFilter.' + method }, 'get');
        helper.addParams(params, 'post');
        helper.useCallbackInCaseOfError();
        helper.setErrorCallback(null);
        return new Promise(function (resolve, reject) {
            helper.send().then(function (answer) {
                if (answer && answer.result === 'error') {
                    reject(new Error(answer.message || ''));
                    return;
                }
                resolve(answer);
            }, reject);
            if (helper.requestHandle) {
                helper.requestHandle.fail(function (xhr) {
                    if (xhr.status === 0 && xhr.statusText !== 'abort') {
                        window.setTimeout(function () {
                            reject(xhr);
                        }, 1000);
                    }
                });
            }
        });
    }

    function notFoundText(t, button) {
        return fill(t.notFound || '', button.dataset.idvisit || '').replace('%2$s', function () {
            return button.dataset.idsite || '';
        });
    }

    /**
     * The outcome of the visit's job. Done with the visit deleted: the row is marked. Done without a deleted visit:
     * it was not there any more. Stopped or failed: the button can be used again.
     */
    function finish(job, button, target, t) {
        if (job && job.status === 'done' && job.deleted_visits > 0) {
            markDeleted(target, button, t); // announced there (role status), no second notice at the top
            return;
        }
        var reason;
        if (job && job.status === 'done') {
            reason = notFoundText(t, button);
        } else if (job && job.status === 'cancelled') {
            reason = fill(t.cancelled || '', String(job.idjob));
        } else {
            reason = errorText(job && job.error, t);
        }
        if (target !== button) {
            target.parentNode.replaceChild(button, target);
        }
        button.disabled = false;
        button.focus();
        showRowError(button, fill(t.failed || '%1$s', reason)); // announced there (role alert)
    }

    var FAST_TRIES = 24; // every 5 s the page works on the queue itself, about two minutes
    var SLOW_TRIES = 60; // then once a minute it only asks how the job is, for about an hour

    /**
     * While another deletion holds the queue the job waits. The page then works on the queue itself, as the plugin's
     * admin page does, for about two minutes; after that it only looks once a minute until the queue's next run
     * (admin page, hourly task or console) has deleted the visit, and the row shows the outcome.
     */
    function waitForJob(ajax, idJob, button, note, t, tries) {
        if (tries <= 0) {
            return;
        }
        var fast = tries > SLOW_TRIES;
        window.setTimeout(function () {
            (fast ? request(ajax, 'processJobs', {}) : request(ajax, 'getJob', { idJob: idJob }).then(function (job) {
                return { jobs: job && (job.status === 'queued' || job.status === 'running') ? [job] : [] };
            })).then(function (result) {
                var active = (result && result.jobs) || [];
                for (var i = 0; i < active.length; i++) {
                    if (active[i].idjob === idJob) {
                        waitForJob(ajax, idJob, button, note, t, tries - 1);
                        return null;
                    }
                }
                return request(ajax, 'getJob', { idJob: idJob }).then(function (job) {
                    finish(job, button, note, t);
                });
            }).then(null, function () {
                // a lost request (processJobs or getJob) is simply tried again
                waitForJob(ajax, idJob, button, note, t, tries - 1);
            });
        }, fast ? 5000 : 60000);
    }

    function deleteVisit(button) {
        var t = texts();
        var ajax = window.CoreHome && window.CoreHome.AjaxHelper;
        if (typeof ajax !== 'function' || button.disabled) {
            return; // one deletion per button, also after a double click on the dialog's button
        }
        button.disabled = true;
        var oldError = button.parentNode ? button.parentNode.querySelector('.fwdvf-vl-error') : null;
        if (oldError) {
            oldError.parentNode.removeChild(oldError);
        }
        request(ajax, 'deleteVisit', { idSite: button.dataset.idsite, idVisit: button.dataset.idvisit }).then(function (job) {
            if (job && (job.status === 'queued' || job.status === 'running')) {
                var note = replaceButton(button, t.queuedShort || '');
                notify(t.queued || '', 'info');
                waitForJob(ajax, job.idjob, button, note, t, FAST_TRIES + SLOW_TRIES);
                return;
            }
            finish(job, button, button, t);
        }, function (error) {
            button.disabled = false;
            button.focus();
            // without an answer of the API (request() rejects with no Error then) nobody knows whether the visit is gone
            showRowError(button, error instanceof Error
                ? fill(t.failed || '%1$s', errorText(error, t))
                : t.withoutAnswer || t.requestFailed || '');
        });
    }

    function ask(button) {
        var helper = window.piwikHelper;
        if (!helper || typeof helper.modalConfirm !== 'function') {
            return;
        }
        var box = confirmBox(texts(), button.dataset.visit || '');
        var used = false;
        helper.modalConfirm(box, {
            validation: function () {
                if (used) {
                    return;
                }
                used = true;
                closeDialog(box);
                deleteVisit(button);
            }
        }, {
            // Cancel gets the focus in every Matomo version (5.1 would focus the first button, the delete action)
            onOpenEnd: function () {
                var cancel = document.querySelector(DIALOG_FOCUS);
                if (cancel) {
                    cancel.focus();
                }
            },
            // the dialog is built anew for every click; do not keep closed ones in the page
            onCloseEnd: function () {
                window.$(box).closest('.modal').remove();
            }
        });
    }

    document.addEventListener('click', function (event) {
        var target = event.target;
        var button = target && target.closest ? target.closest('.fwdvf-vl-delete') : null;
        if (!button || button.disabled) {
            return;
        }
        event.preventDefault();
        event.stopPropagation();
        ask(button);
    }, true);
}());
