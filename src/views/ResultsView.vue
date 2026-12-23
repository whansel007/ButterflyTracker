<script setup>
import { useButterfliesStore } from '@/stores/butterflies';
import { useDetailsStore } from '@/stores/details';
import { onMounted, ref } from 'vue';

const butterfliesStore = useButterfliesStore();
const detailsStore = useDetailsStore();

const report = ref('');
const resetReady = ref(false);

function toMinutes(time) {
  const timeList = time.split(':');
  const hours = parseInt(timeList[0]);
  const minutes = parseInt(timeList[1]);
  return hours * 60 + minutes;
}

function to12Clock(totalMinutes) {
  let hour = Math.floor(totalMinutes / 60);
  let minutes = totalMinutes % 60;
  let ext;

  if (totalMinutes > toMinutes('12:00')) {
    if (hour > 12) {
      hour -= 12;
    }
    ext = 'PM';
  } else {
    ext = 'AM';
  }

  return (hour < 10 ? '0' + hour : hour) + ':' + (minutes < 10 ? '0' + minutes : minutes) + ' ' + ext;
}

// Report building
function buildReport() {
  report.value = '';
  report.value += 'Transect ' + detailsStore.transect + '\n';
  report.value += detailsStore.date.split('-').reverse().join('-') + ' | ';
  report.value += to12Clock(toMinutes(detailsStore.time)) + ' - ';
  report.value += to12Clock(toMinutes(detailsStore.time) + 20) + '\n';
  report.value += 'Weather : ' + detailsStore.weather + '\n';
  report.value += 'Confidence : ' + detailsStore.confidence + '\n\n';

  const countedButterflies = butterfliesStore.butterflies.filter((b) => b.count > 0);
  if (countedButterflies.length === 0) {
    report.value += 'No butterflies recorded.\n';
  } else {
    for (const b of countedButterflies) {
      report.value += b.name + ', ' + b.count + '\n';
    }
  }

  if (detailsStore.notes) {
    report.value += '\nNotes:\n' + detailsStore.notes;
  }
}

onMounted(buildReport);

function copyReport() {
  navigator.clipboard.writeText(report.value);
  alert('Report Copied!');
}

function showReset() {
  resetReady.value = !resetReady.value;
}

function resetAll() {
  resetReady.value = false;
  detailsStore.resetDetails();
  butterfliesStore.resetAllCount();
  buildReport();
}
</script>

<template>
  <div class="results-view">
    <header class="view-header">
      <h1>Survey Results</h1>
      <p class="text-muted">{{ butterfliesStore.getTotalButterflyCount() }} butterflies counted</p>
    </header>

    <section class="report-section" aria-label="Survey report">
      <div class="report-card card">
        <div class="card-body report-body">
          <pre class="report-text">{{ report }}</pre>
        </div>
      </div>
    </section>

    <section class="actions-section" aria-label="Report actions">
      <div class="actions-primary">
        <button @click="copyReport" class="btn btn-primary btn-lg w-100 w-md-auto" aria-label="Copy report to clipboard">
          <span aria-hidden="true">📋</span> Copy Report
        </button>
        <button
          @click="showReset"
          class="btn btn-lg w-100 w-md-auto"
          :class="resetReady ? 'btn-warning' : 'btn-danger-outline'"
          :aria-pressed="resetReady"
          :aria-label="resetReady ? 'Cancel reset' : 'Show reset confirmation'"
        >
          <span aria-hidden="true">{{ resetReady ? '✕' : '🗑️' }}</span>
          {{ resetReady ? 'Cancel' : 'Reset Survey' }}
        </button>
      </div>

      <div v-if="resetReady" class="reset-confirmation card">
        <div class="card-body text-center">
          <p class="reset-warning">Are you sure you want to reset the entire survey?</p>
          <p class="text-muted small">This will clear all butterfly counts and survey details.</p>
          <div class="reset-actions">
            <button @click="resetAll" class="btn btn-danger btn-lg" aria-label="Confirm reset survey">
              <span aria-hidden="true">⚠️</span> Confirm Reset
            </button>
            <button @click="showReset" class="btn btn-secondary btn-lg" aria-label="Cancel reset">
              Keep Survey
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.results-view {
  padding: var(--space-4);
  padding-bottom: calc(var(--touch-target-min) * 3 + var(--safe-bottom));
}

.view-header {
  margin-bottom: var(--space-4);
  text-align: center;
}

.view-header h1 {
  margin-bottom: var(--space-1);
}

.view-header .text-muted {
  font-size: var(--text-base);
}

/* Report Card */
.report-section {
  margin-bottom: var(--space-4);
}

.report-card {
  border-color: var(--color-border);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.report-body {
  padding: var(--space-4);
  min-height: 200px;
}

.report-text {
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  line-height: var(--leading-relaxed);
  color: var(--color-text-primary);
  white-space: pre-wrap;
  word-wrap: break-word;
  background: transparent;
  border: none;
}

/* Actions */
.actions-section {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  max-width: 600px;
  margin: 0 auto;
}

.actions-primary {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

@media (min-width: 576px) {
  .actions-primary {
    flex-direction: row;
    justify-content: center;
  }
}

.btn-lg {
  padding: var(--space-4) var(--space-6);
  font-size: var(--text-base);
  min-height: 52px;
}

.btn-lg span:first-child {
  margin-right: var(--space-2);
}

/* Reset Confirmation */
.reset-confirmation {
  border-color: var(--color-warning);
  background-color: var(--color-warning-bg);
  animation: slideDown var(--transition-base) ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.reset-warning {
  font-size: var(--text-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-2);
}

.reset-actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-top: var(--space-4);
}

@media (min-width: 576px) {
  .reset-actions {
    flex-direction: row;
    justify-content: center;
  }
}

/* Reduce motion */
@media (prefers-reduced-motion: reduce) {
  .reset-confirmation,
  .btn {
    transition: none;
    animation: none;
  }
}
</style>