const CACHE = 'schedule-cache-v1';
const ASSETS = [
  './','./index.html','./css/style.css','./css/tables.css','./css/schedule.css',
  './js/app.js','./js/database.js','./js/models.js','./js/ui.js','./js/tables.js','./js/schedule.js','./js/algorithm.js',
  './js/validator.js','./js/sanpin.js','./js/export.js','./js/import.js','./js/storage.js','./js/utils.js','./js/federal_plan.js','./js/subjects_rules.js','./js/homework.js','./js/controlworks.js',
  './data/federal_hours_2026.json','./data/federal_subject_rules_2026.json','./data/difficulty_scale.json','./data/default_data.json'
];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))));
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));
