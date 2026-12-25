<!--
  Matomo - free/libre analytics platform
  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Feinwerk feedback kit, which every Feinwerk plugin ships: a
  question with thumbs up and down under the admin page, sent through the plugin's API method
  sendFeedback (the Matomo server talks to Feinwerk, never the browser), and a support link in a
  new tab. The admin page has no website context, so the request names no website.
  One compact line, the same markup in every Feinwerk plugin: after a vote
  the thanks takes the place of question and thumbs (is-voted, FeedbackBar.less); after a thumb down
  it ends with the link to the support, which replaces the one beside it. In a narrow row
  (is-narrow, see fit()) a short question and the support icon show; screen readers keep the whole
  question and the word.
-->
<template>
  <div
    v-if="feedback.enabled || feedback.supportUrl"
    ref="row"
    class="fwdvf-feedback"
    :class="{ 'is-voted': vote !== '', 'has-write-link': hasWriteLink }"
  >
    <template v-if="feedback.enabled">
      <span
        ref="question"
        class="fwdvf-feedback__question"
        :title="question"
      >{{ question }}</span>
      <span
        class="fwdvf-feedback__short"
        :title="question"
        aria-hidden="true"
      >{{ tr('FeedbackQuestionShort') }}</span>
      <button
        v-for="choice in choices"
        :key="choice"
        type="button"
        class="fwdvf-feedback__thumb"
        :title="label(choice)"
        :aria-label="label(choice)"
        :aria-pressed="vote === choice ? 'true' : 'false'"
        :disabled="vote !== ''"
        @click="send(choice, $event)"
      >
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          aria-hidden="true"
          focusable="false"
          :class="`fwdvf-feedback__icon--${choice}`"
        >
          <path :d="thumbPath" />
        </svg>
      </button>
      <span
        ref="thanks"
        class="fwdvf-feedback__thanks"
        role="status"
        :title="hasWriteLink ? `${thanks} ${tr('FeedbackThanksDownLink')}` : thanks"
      ><template v-if="hasWriteLink"><span
        class="fwdvf-feedback__lead"
      >{{ `${thanks} ` }}</span><a
        ref="write"
        class="fwdvf-feedback__write"
        :href="feedback.supportUrl"
        target="_blank"
        rel="noopener noreferrer"
        :title="tr('SupportTitle')"
      >{{ tr('FeedbackThanksDownLink') }}</a></template><template
        v-else
      >{{ thanks }}</template></span>
    </template>
    <a
      v-if="feedback.supportUrl"
      ref="support"
      class="fwdvf-feedback__support"
      :href="feedback.supportUrl"
      target="_blank"
      rel="noopener noreferrer"
      :title="tr('SupportTitle')"
    ><svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      aria-hidden="true"
      focusable="false"
    ><circle cx="12" cy="12" r="9" /><path :d="helpPath" /></svg><span
      class="fwdvf-feedback__word"
    >{{ tr('Support') }}</span></a>
  </div>
</template>

<script lang="ts">
import { defineComponent, markRaw, PropType } from 'vue';
import { AjaxHelper, translate } from 'CoreHome';

const PLUGIN = 'FeinwerkDeleteVisitsFilter';

/** a thumb outline (24 x 24); the down thumb is the same, rotated */
const THUMB_PATH = 'M3 10h4v10H3zM7 10l4-7c1.3 0 2.2 1.1 2 2.4L12.4 9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7';
// question mark of the help icon in the support link (footer variant A)
const HELP_PATH = 'M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 17h.01';

/** a question with less room than this (in pixels) that is cut gives way to the short one */
const ROOM = 160;

type Vote = 'up' | 'down';

/** delivered by the plugin (Ui/AdminPageProps): switch, support URL, plugin version */
export interface FeedbackSettings {
  enabled: boolean;
  supportUrl: string;
  version: string;
}

/** localStorage: this browser's vote per question and plugin version (a convenience only) */
function storageKey(topic: string): string {
  return `${PLUGIN}.feedback.${topic}`;
}

function storedVote(topic: string, version: string): '' | Vote {
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey(topic)) || '{}');
    return stored.version === version && (stored.vote === 'up' || stored.vote === 'down') ? stored.vote : '';
  } catch (e) {
    return '';
  }
}

export default defineComponent({
  props: {
    /** the store "topic": one of the plugin's PluginFeedback::TOPICS */
    topic: { type: String, required: true },
    /** the question, already translated */
    question: { type: String, required: true },
    feedback: {
      type: Object as PropType<FeedbackSettings>,
      default: () => ({ enabled: false, supportUrl: '', version: '' }),
    },
  },
  data() {
    return {
      vote: storedVote(this.topic, this.feedback.version) as '' | Vote,
      resized: null as ResizeObserver | null,
    };
  },
  computed: {
    choices(): Vote[] {
      return ['up', 'down'];
    },
    thumbPath(): string {
      return THUMB_PATH;
    },
    helpPath(): string {
      return HELP_PATH;
    },
    thanks(): string {
      if (!this.vote) {
        return '';
      }
      return this.hasWriteLink ? this.tr('FeedbackThanksDown') : this.tr('FeedbackThanks');
    },
    /**
     * After a thumb down the thanks ends with the link to the support, not the one beside it.
     * With the question switched off there is no thanks: an earlier vote changes nothing then.
     */
    hasWriteLink(): boolean {
      return this.feedback.enabled && this.vote === 'down' && this.feedback.supportUrl !== '';
    },
  },
  mounted() {
    this.fit();
    const row = this.$refs.row as HTMLElement | undefined;
    if (row && typeof window.ResizeObserver === 'function') {
      // a hidden row has no width: it is measured when it appears
      this.resized = markRaw(new window.ResizeObserver(() => this.fit()));
      this.resized.observe(row);
    }
  },
  beforeUnmount() {
    if (this.resized) {
      this.resized.disconnect();
    }
  },
  methods: {
    /**
     * is-narrow on a row that leaves the question only a scrap, or cuts the thanks: after a thumb
     * down the link in it then stays alone. Measured without the class.
     */
    fit() {
      const row = this.$refs.row as HTMLElement | undefined;
      if (!row) {
        return;
      }
      row.classList.remove('is-narrow');
      const text = (this.vote ? this.$refs.thanks : this.$refs.question) as HTMLElement | undefined;
      const scrap = !!text && (this.vote !== '' || text.clientWidth < ROOM);
      if (text && scrap && text.scrollWidth > text.clientWidth + 1) {
        row.classList.add('is-narrow');
      }
    },
    tr(key: string): string {
      return translate(`${PLUGIN}_${key}`);
    },
    label(choice: Vote): string {
      return choice === 'up' ? this.tr('FeedbackYes') : this.tr('FeedbackNo');
    },
    send(vote: Vote, event: MouseEvent) {
      this.vote = vote;
      // the thumb goes: whoever voted by keyboard (no mouse click counted) or with a screen reader
      // (no pointer named) goes on at the link to the support, not at the top of the page
      const byKeyboard = event.detail === 0 || (event as PointerEvent).pointerType === '';
      this.$nextTick(() => {
        this.fit();
        const link = (this.$refs.write || this.$refs.support) as HTMLElement | undefined;
        if (byKeyboard && link) {
          link.focus({ preventScroll: true });
        }
      });
      try {
        const stored = { version: this.feedback.version, vote };
        window.localStorage.setItem(storageKey(this.topic), JSON.stringify(stored));
      } catch (e) {
        // private mode or blocked storage: the thanks is shown anyway
      }
      // Best effort: the vote is a hint for Feinwerk, a failed request needs no error message.
      AjaxHelper.post(
        { method: `${PLUGIN}.sendFeedback` },
        { topic: this.topic, vote },
        { createErrorNotification: false, abortable: false },
      ).catch(() => undefined);
    },
  },
});
</script>
