<script setup lang="ts">
import { ref } from 'vue';
import VPButton from 'vitepress/dist/client/theme-default/components/VPButton.vue';
import Card from '../base/Card.vue';
import Input from '../base/Input.vue';
import { track } from '../../utils/openpanel';
import type { WaitlistProduct } from './products';
import './waitlist.css';
import getBaseUrl from '../../utils/getBaseUrl.ts';

const props = defineProps<{
  product: WaitlistProduct;
}>();

const ERROR_MESSAGES: Record<number, string> = {
  400: '请输入有效的电子邮件地址。',
  429: '尝试次数过多。请等待一分钟后重试。',
};
const GENERIC_ERROR = '操作失败。请重试。';

const email = ref('');
const useCase = ref('');
const website = ref('');
const isSubmitting = ref(false);
const isSubmitted = ref(false);
const errorMessage = ref('');
const hasEmailError = ref(false);

async function onSubmit() {
  isSubmitting.value = true;
  errorMessage.value = '';
  hasEmailError.value = false;

  try {
    const response = await fetch(`${getBaseUrl()}/api/waitlist`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.value.trim(),
        product: props.product.id,
        use_case: useCase.value.trim(),
        website: website.value,
      }),
    });

    if (response.ok) {
      track('waitlist_submit', { product: props.product.id });
      isSubmitted.value = true;
      return;
    }

    errorMessage.value = ERROR_MESSAGES[response.status] ?? GENERIC_ERROR;
    hasEmailError.value = response.status === 400;
  } catch {
    errorMessage.value = GENERIC_ERROR;
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<template>
  <Card class="waitlist-card">
    <div
      v-if="isSubmitted"
      class="waitlist-card-header"
      role="status"
    >
      <h2 class="waitlist-card-title">请查看收件箱</h2>
      <p class="waitlist-card-description">
        我们已将确认链接发送至 <strong>{{ email.trim() }}</strong
        >。点击链接即可加入 {{ product.name }} 的等候名单。
      </p>
    </div>

    <template v-else>
      <div class="waitlist-card-header">
        <h2 class="waitlist-card-title">加入等候名单</h2>
        <p class="waitlist-card-description">{{ product.cardDescription }}</p>
      </div>

      <form
        class="waitlist-form"
        @submit.prevent="onSubmit"
      >
        <div class="waitlist-field">
          <label
            class="waitlist-label"
            for="waitlist-email"
            >电子邮件地址</label
          >
          <Input
            id="waitlist-email"
            v-model="email"
            class="waitlist-input"
            type="email"
            name="email"
            autocomplete="email"
            placeholder="you@example.com"
            required
            :aria-invalid="hasEmailError"
          />
        </div>

        <div class="waitlist-field">
          <label
            class="waitlist-label"
            for="waitlist-use-case"
          >
            {{ product.useCaseLabel }}
            <span class="waitlist-label-hint">（选填）</span>
          </label>
          <Input
            id="waitlist-use-case"
            v-model="useCase"
            class="waitlist-input"
            type="text"
            name="use_case"
            maxlength="200"
            autocomplete="off"
            :placeholder="product.useCasePlaceholder"
          />
        </div>

        <!-- Honeypot: people never see this field, so anything in it came from a bot. -->
        <div
          class="honeypot"
          aria-hidden="true"
        >
          <label>
            Website
            <input
              v-model="website"
              type="text"
              name="website"
              tabindex="-1"
              autocomplete="off"
            />
          </label>
        </div>

        <div class="waitlist-actions">
          <VPButton
            class="waitlist-button"
            type="submit"
            size="big"
            :text="isSubmitting ? '正在加入…' : '加入等候名单'"
            :disabled="isSubmitting"
          />
          <div aria-live="polite">
            <p
              v-if="errorMessage"
              class="waitlist-error"
            >
              {{ errorMessage }}
            </p>
          </div>
        </div>

        <p class="privacy-note">
          我们会保存你的电子邮件地址和回答，用于发送 {{ product.name }} 的上线动态。
          你可以随时退订。
          <a
            class="waitlist-link"
            href="/privacy"
            >隐私声明</a
          >
        </p>
      </form>
    </template>
  </Card>
</template>

<style scoped>
.honeypot {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.privacy-note {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--vp-c-text-2);
}

.privacy-note .waitlist-link {
  font-weight: 400;
}

strong {
  font-weight: 600;
  color: var(--vp-c-text-1);
}
</style>
