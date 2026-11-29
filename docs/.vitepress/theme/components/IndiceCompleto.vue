<script setup lang="ts">
import { withBase } from 'vitepress'
import { data as sections } from '../../data/indice.data'
</script>

<template>
  <div class="indice-wrapper">
    <section v-for="sec in sections" :key="sec.folder" class="indice-section">
      <div class="indice-sec-head">
        <h2>
          <a :href="withBase(sec.link)">{{ sec.title }}</a>
        </h2>
        <span class="indice-count">{{ sec.items.length + 1 }} pág.</span>
      </div>
      <ul class="indice-list">
        <li>
          <a :href="withBase(sec.link)"><strong>Visão Geral da Seção</strong></a>
        </li>
        <li v-for="item in sec.items" :key="item.link">
          <a :href="withBase(item.link)">
            <span v-if="item.isPlaybook" class="badge-pb">Playbook</span>
            {{ item.title }}
          </a>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.indice-wrapper {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.25rem;
  margin-top: 1.5rem;
}

.indice-section {
  padding: 1.1rem 1.2rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
}

.indice-sec-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.5rem;
  border-bottom: 1px solid var(--vp-c-divider);
  padding-bottom: 0.5rem;
  margin-bottom: 0.75rem;
}

.indice-sec-head h2 {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 1.02rem;
}

.indice-count {
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.indice-list {
  margin: 0;
  padding-left: 1.1rem;
  font-size: 0.9rem;
  line-height: 1.65;
}

.badge-pb {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.05rem 0.4rem;
  margin-right: 0.35rem;
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
</style>
