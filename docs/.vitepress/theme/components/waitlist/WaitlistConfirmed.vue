<script setup lang="ts">
import { onMounted, ref } from 'vue';
import Card from '../base/Card.vue';
import WaitlistSurvey from './WaitlistSurvey.vue';
import { waitlistProducts, type WaitlistProduct } from './products';
import { track } from '../../utils/openpanel';
import './waitlist.css';
import Icon from '@lucide/vue/src/Icon.ts';
import { circleCheck } from '../../../data/iconNodes';

const status = ref<'pending' | 'confirmed' | 'invalid' | 'error'>('pending');
const product = ref<WaitlistProduct>();
const contactId = ref<string>();
const useCase = ref<string>();

// This page is prerendered, so the query string is only available after hydration.
// `/api/waitlist/confirm` redirects here with `?product=…`, plus `&status=invalid|error` when it failed,
// or `&contactId=…&use-case=…` for the survey's hidden fields when it succeeded.
onMounted(() => {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('product');
  contactId.value = params.get('contactId') || undefined;
  useCase.value = params.get('use-case') || undefined;

  product.value =
    productId && Object.hasOwn(waitlistProducts, productId)
      ? waitlistProducts[productId]
      : undefined;

  if (params.get('status') === 'error') {
    status.value = 'error';
  } else if (product.value && !params.has('status')) {
    status.value = 'confirmed';
    track('waitlist_confirmed', { product: product.value.id });
  } else {
    status.value = 'invalid';
  }
});
</script>

<template>
  <section class="waitlist-confirmed">
    <Card
      v-if="status === 'confirmed' && product"
      class="waitlist-card"
      role="status"
    >
      <div class="waitlist-card-header">
        <div class="waitlist-card-icon">
          <Icon :icon-node="circleCheck" name="check" />
        </div>
        <h1 class="waitlist-card-title">你已加入等候名单</h1>
        <p class="waitlist-card-description">
          感谢确认。我们会通过电子邮件向你发送 {{ product.name }} 的上线动态。
        </p>
      </div>
    </Card>

    <WaitlistSurvey
      v-if="status === 'confirmed' && product"
      :product="product"
      :contact-id="contactId"
      :use-case="useCase"
    />

    <Card
      v-if="status === 'error'"
      class="waitlist-card"
    >
      <div class="waitlist-card-header">
        <h1 class="waitlist-card-title">操作失败</h1>
        <p class="waitlist-card-description">
          刚才无法确认你的电子邮件地址。请几分钟后重新点击邮件中的链接。
        </p>
      </div>
    </Card>

    <Card
      v-if="status === 'invalid'"
      class="waitlist-card"
    >
      <div class="waitlist-card-header">
        <h1 class="waitlist-card-title">链接已过期</h1>
        <p class="waitlist-card-description">
          你的确认链接无效或已过期。
          <a
            class="waitlist-link"
            :href="product?.path ?? '/mcp'"
            >重新加入等候名单</a
          >
          即可获取新链接。
        </p>
      </div>
    </Card>
  </section>
</template>

<style scoped>
.waitlist-confirmed {
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 960px;
  min-height: calc(100vh - var(--vp-nav-height) - 113px);
  margin: 0 auto;
  padding: 80px 24px 64px;
}

.waitlist-card-icon {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 6px;
  background-color: var(--vp-c-green-soft);
  color: var(--vp-c-green-1);
  margin-bottom: 16px;
}
</style>
