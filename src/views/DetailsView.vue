<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useDetailsStore } from '@/stores/details';
import { useButterfliesStore } from '@/stores/butterflies';

const location = ref({ lat: null, lon: null });
const weather = ref(null);
const showWeather = ref(false);
const loadingText = ref('');
const OPENWEATHER_KEY = import.meta.env.VITE_OPENWEATHER_KEY;

function setToCurrentTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  detailsStore.time = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;

  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const date = now.getDate();
  detailsStore.date = `${year.toString().padStart(4, '0')}-${month.toString().padStart(2, '0')}-${date.toString().padStart(2, '0')}`;
}

function getLocation() {
  if (!navigator.geolocation) {
    location.value = { lat: null, lon: null, error: 'Location not supported in this browser' };
    return Promise.reject(new Error('Geolocation not supported'));
  }

  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (geolocation) => {
        location.value = {
          lat: geolocation.coords.latitude,
          lon: geolocation.coords.longitude,
          error: null
        };
        resolve();
      },
      (error) => {
        location.value = { lat: null, lon: null, error: `Encountered an error: ${error.message}` };
        reject(error);
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  });
}

const detailsStore = useDetailsStore();
const butterfliesStore = useButterfliesStore();

function resetAllCount() {
  butterfliesStore.resetAllCount();
}

function selectTheme(event) {
  const theme = event.target.value;
  localStorage.setItem('theme', theme);
  document.documentElement.setAttribute('data-theme', theme);
}

async function getCurrentWeather() {
  loadingText.value = 'Loading...';
  showWeather.value = false;

  try {
    await getLocation();
    await getWeather();
    showWeather.value = true;
    loadingText.value = '';
  } catch (e) {
    console.log(e);
    loadingText.value = 'Sorry, there was an error getting weather. Please try again.';
    showWeather.value = false;
  }
}

async function getWeather() {
  try {
    const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: {
        lat: location.value.lat,
        lon: location.value.lon,
        appid: OPENWEATHER_KEY,
      },
    });

    weather.value = response.data;
  } catch (e) {
    console.log(e);
    loadingText.value = 'Failed to fetch weather data.';
    throw e;
  }
}
</script>

<template>
  <div class="details-view">
    <header class="view-header">
      <h1>Survey Details</h1>
      <p class="text-muted">Enter transect information for your survey</p>
    </header>

    <form @submit.prevent="detailsStore.saveDetails" class="details-form">
      <!-- Date & Time Section -->
      <details class="details-section" open>
        <summary class="details-summary">
          <span class="details-icon" aria-hidden="true">📅</span>
          <span>Date & Time</span>
        </summary>
        <div class="details-content">
          <div class="form-row">
            <div class="form-group">
              <label for="survey-date" class="form-label">Date</label>
              <input
                id="survey-date"
                type="date"
                v-model="detailsStore.date"
                @change="detailsStore.saveDetails"
                class="form-input"
                required
              >
            </div>
            <div class="form-group">
              <label for="survey-time" class="form-label">Time</label>
              <input
                id="survey-time"
                type="time"
                v-model="detailsStore.time"
                @change="detailsStore.saveDetails"
                class="form-input"
                required
              >
            </div>
          </div>
          <div class="form-actions">
            <button type="button" @click="setToCurrentTime" class="btn btn-secondary">
              <span aria-hidden="true">🕐</span> Set to Current
            </button>
          </div>
        </div>
      </details>

      <!-- Environment Section -->
      <details class="details-section">
        <summary class="details-summary">
          <span class="details-icon" aria-hidden="true">🌤️</span>
          <span>Environment</span>
        </summary>
        <div class="details-content">
          <div class="form-row">
            <div class="form-group">
              <label for="survey-weather" class="form-label">Weather</label>
              <select
                id="survey-weather"
                v-model="detailsStore.weather"
                @change="detailsStore.saveDetails"
                class="form-select"
              >
                <option value="Sunny">☀️ Sunny</option>
                <option value="Clear">🌤️ Clear</option>
                <option value="Cloudy">☁️ Cloudy</option>
                <option value="Partly Cloudy">⛅ Partly Cloudy</option>
                <option value="Overcast">☁️ Overcast</option>
                <option value="Rainy">🌧️ Rainy</option>
              </select>
            </div>
            <div class="form-group">
              <label for="survey-transect" class="form-label">Transect</label>
              <select
                id="survey-transect"
                v-model="detailsStore.transect"
                @change="detailsStore.saveDetails"
                class="form-select"
              >
                <option value="1 (Fort Canning Park)">1 — Fort Canning Park</option>
                <option value="2 (LKS Library)">2 — LKS Library</option>
                <option value="3 (Dhoby Ghaut)">3 — Dhoby Ghaut</option>
                <option value="4 (Istana Park)">4 — Istana Park</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group form-group--full">
              <label for="survey-confidence" class="form-label">Confidence Level</label>
              <select
                id="survey-confidence"
                v-model="detailsStore.confidence"
                @change="detailsStore.saveDetails"
                class="form-select"
              >
                <option value="1">1 — Low</option>
                <option value="2">2 — Fair</option>
                <option value="3">3 — Moderate</option>
                <option value="4">4 — High</option>
                <option value="5">5 — Very High</option>
              </select>
            </div>
          </div>
        </div>
      </details>

      <!-- Location & Weather Section -->
      <details class="details-section">
        <summary class="details-summary">
          <span class="details-icon" aria-hidden="true">📍</span>
          <span>Location & Weather</span>
        </summary>
        <div class="details-content">
          <div class="weather-actions">
            <button
              type="button"
              @click="getCurrentWeather"
              class="btn btn-primary"
              :disabled="loadingText === 'Loading...'"
            >
              <span v-if="loadingText === 'Loading...'" aria-hidden="true">⏳</span>
              <span v-else aria-hidden="true">🌡️</span>
              {{ loadingText === 'Loading...' ? 'Loading...' : 'Get Current Weather' }}
            </button>
          </div>

          <div class="weather-display" v-if="showWeather && weather">
            <div class="weather-grid">
              <div class="weather-item">
                <span class="weather-label">Temperature</span>
                <span class="weather-value">{{ Math.round(weather.main.temp - 273.15) }}°C</span>
              </div>
              <div class="weather-item">
                <span class="weather-label">Condition</span>
                <span class="weather-value">{{ weather.weather[0]?.main }}</span>
              </div>
              <div class="weather-item">
                <span class="weather-label">Humidity</span>
                <span class="weather-value">{{ weather.main.humidity }}%</span>
              </div>
              <div class="weather-item">
                <span class="weather-label">Wind</span>
                <span class="weather-value">{{ Math.round(weather.wind.speed * 3.6) }} km/h</span>
              </div>
            </div>
            <div class="weather-coords">
              <small>Lat: {{ location.lat?.toFixed(4) }}, Lon: {{ location.lon?.toFixed(4) }}</small>
            </div>
          </div>

          <div class="weather-display" v-else-if="loadingText && loadingText !== 'Loading...'">
            <p class="text-danger">{{ loadingText }}</p>
          </div>

          <div class="weather-hint" v-else>
            <p class="text-muted small">Tap "Get Current Weather" to fetch conditions for your location.</p>
          </div>
        </div>
      </details>

      <!-- Notes Section -->
      <details class="details-section">
        <summary class="details-summary">
          <span class="details-icon" aria-hidden="true">📝</span>
          <span>Notes</span>
        </summary>
        <div class="details-content">
          <div class="form-group form-group--full">
            <label for="survey-notes" class="form-label">Additional Notes</label>
            <textarea
              id="survey-notes"
              v-model="detailsStore.notes"
              @change="detailsStore.saveDetails"
              class="form-textarea"
              placeholder="Any observations, notable sightings, or conditions..."
              rows="4"
            ></textarea>
          </div>
        </div>
      </details>

      <!-- Settings Section -->
      <details class="details-section">
        <summary class="details-summary">
          <span class="details-icon" aria-hidden="true">⚙️</span>
          <span>Settings</span>
        </summary>
        <div class="details-content">
          <div class="form-row">
            <div class="form-group">
              <label for="app-theme" class="form-label">Theme</label>
              <select
                id="app-theme"
                class="form-select"
                :value="localStorage.getItem('theme') || 'light'"
                @change="selectTheme"
              >
                <option value="light">Light (outdoor-readable)</option>
                <option value="dark">Dark</option>
              </select>
            </div>
            <div class="form-group form-group--full">
              <label for="app-reset-count" class="form-label">Reset Butterfly Count</label>
              <button
                type="button"
                @click="resetAllCount"
                class="btn btn-danger w-100"
              >
                <span aria-hidden="true">🗑️</span> Reset All
              </button>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group form-group--full">
              <p class="text-muted small">
                Theme preference is persisted via localStorage and will
                restore on your next visit.
              </p>
            </div>
          </div>
        </div>
      </details>
    </form>
  </div>
</template>

<style scoped>
.details-view {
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

.details-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  max-width: 600px;
  margin: 0 auto;
}

/* Collapsible Sections */
.details-section {
  background-color: var(--color-surface-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: box-shadow var(--transition-fast), border-color var(--transition-fast);
}

.details-section:hover {
  box-shadow: var(--shadow-md);
  border-color: var(--color-border-strong);
}

.details-summary {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4);
  cursor: pointer;
  list-style: none;
  user-select: none;
  font-weight: var(--font-weight-semibold);
  font-size: var(--text-base);
  color: var(--color-text-primary);
  background-color: var(--color-surface-elevated);
  border: none;
  width: 100%;
  text-align: left;
}

.details-summary::-webkit-details-marker {
  display: none;
}

.details-summary::marker {
  display: none;
}

.details-icon {
  font-size: var(--text-xl);
  line-height: 1;
  flex-shrink: 0;
}

.details-content {
  padding: 0 var(--space-4) var(--space-4);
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

/* Form Layout */
.form-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}

@media (min-width: 576px) {
  .form-row {
    grid-template-columns: repeat(2, 1fr);
  }
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.form-group--full {
  grid-column: 1 / -1;
}

.form-label {
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-secondary);
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  min-height: var(--touch-target-min);
}

.form-actions {
  margin-top: var(--space-2);
  display: flex;
  justify-content: flex-start;
}

/* Weather Display */
.weather-actions {
  display: flex;
  justify-content: center;
  margin-bottom: var(--space-3);
}

.weather-display {
  text-align: center;
}

.weather-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-3);
  margin-bottom: var(--space-3);
}

@media (min-width: 576px) {
  .weather-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.weather-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-3);
  background-color: var(--color-surface);
  border-radius: var(--radius-md);
}

.weather-label {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-muted);
  font-weight: var(--font-weight-medium);
}

.weather-value {
  font-size: var(--text-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
}

.weather-coords {
  color: var(--color-text-muted);
  font-family: var(--font-mono);
}

.weather-hint {
  padding: var(--space-3);
  background-color: var(--color-surface);
  border-radius: var(--radius-md);
  margin: 0;
}

/* Reduce motion */
@media (prefers-reduced-motion: reduce) {
  .details-section,
  .details-content,
  .btn {
    transition: none;
    animation: none;
  }
}
</style>