const campaigns = [
  {
    id: 1,
    name: "Поиск | Летние шины 2026",
    type: "Поисковая",
    status: "active",
    budget: "45000",
    spent: "32450",
    clicks: "1248",
    ctr: "5.8",
    impressions: "21500"
  },
  {
    id: 2,
    name: "РСЯ | Автосервис Москва",
    type: "Сеть",
    status: "active",
    budget: "30000",
    spent: "18700",
    clicks: "892",
    ctr: "3.2",
    impressions: "27800"
  },
  {
    id: 3,
    name: "Брендовая кампания",
    type: "Поисковая",
    status: "paused",
    budget: "15000",
    spent: "12400",
    clicks: "345",
    ctr: "12.4",
    impressions: "2780"
  },
  {
    id: 4,
    name: "Ретаргетинг | Теплые клиенты",
    type: "Ретаргетинг",
    status: "active",
    budget: "25000",
    spent: "8900",
    clicks: "567",
    ctr: "8.9",
    impressions: "6350"
  },
  {
    id: 5,
    name: "Ретаргетинг | Теплые клиенты",
    type: "Ретаргетинг",
    status: "active",
    budget: "25000",
    spent: "8900",
    clicks: "567",
    ctr: "8.9",
    impressions: "6350"
  },
  {
    id: 5,
    name: "Ретаргетинг | Теплые клиенты",
    type: "Ретаргетинг",
    status: "active",
    budget: "25000",
    spent: "8900",
    clicks: "567",
    ctr: "8.9",
    impressions: "6350"
  }
];

function renderCampaigns() {
  const container = document.getElementById('campaignsContainer');
  container.innerHTML = '';

  campaigns.forEach(campaign => {
    const card = document.createElement('div');
    card.className = `campaign-card border-b last:border-b-0`;
    card.innerHTML = `
      <div class="flex justify-between items-start">
        <div>
          <h3 class="font-medium text-gray-900">${campaign.name}</h3>
          <p class="text-sm text-gray-500 mt-1">${campaign.type}</p>
        </div>
        <span class="status-${campaign.status} text-xs font-medium">
          ${campaign.status === 'active' ? '✓ Активна' : campaign.status === 'paused' ? '⏸ Приостановлена' : '✕ Остановлена'}
        </span>
      </div>

      <div class="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div>
          <p class="text-gray-500">Расход</p>
          <p class="font-semibold">${parseInt(campaign.spent).toLocaleString('ru-RU')} ₽</p>
        </div>
        <div>
          <p class="text-gray-500">Клики</p>
          <p class="font-semibold">${campaign.clicks}</p>
        </div>
      </div>
    `;

    card.addEventListener('click', () => showCampaignDetail(campaign, card));
    container.appendChild(card);
  });
}

function showCampaignDetail(campaign, clickedCard) {
  // Убираем активный класс у всех карточек
  document.querySelectorAll('.campaign-card').forEach(c => c.classList.remove('active'));
  clickedCard.classList.add('active');

  const detailPanel = document.getElementById('campaignDetail');
  const emptyState = document.getElementById('emptyState');

  emptyState.classList.add('hidden');
  detailPanel.classList.remove('hidden');

  detailPanel.innerHTML = `
    <div class="max-w-3xl mx-auto">
      <div class="flex items-center justify-between mb-8">
        <h2 class="text-2xl font-semibold text-gray-900">${campaign.name}</h2>
        <button onclick="closeDetail()" 
                class="text-gray-400 hover:text-gray-600 transition">
          <i class="fas fa-times text-2xl"></i>
        </button>
      </div>

      <div class="bg-white rounded-2xl shadow-sm p-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p class="text-gray-500 text-sm">Статус</p>
            <p class="font-medium mt-1 ${campaign.status === 'active' ? 'text-green-600' : 'text-amber-600'}">
              ${campaign.status === 'active' ? 'Активна' : 'Приостановлена'}
            </p>
          </div>
          <div>
            <p class="text-gray-500 text-sm">Бюджет</p>
            <p class="font-medium mt-1">${parseInt(campaign.budget).toLocaleString('ru-RU')} ₽</p>
          </div>
          <div>
            <p class="text-gray-500 text-sm">Потрачено</p>
            <p class="font-medium mt-1">${parseInt(campaign.spent).toLocaleString('ru-RU')} ₽</p>
          </div>
          <div>
            <p class="text-gray-500 text-sm">CTR</p>
            <p class="font-medium mt-1">${campaign.ctr}%</p>
          </div>
        </div>

        <div class="mt-10 pt-8 border-t">
          <h3 class="font-medium mb-4">Быстрые действия</h3>
          <div class="flex gap-3">
            <button class="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition">Редактировать</button>
            <button class="px-5 py-2.5 bg-green-400 hover:bg-green-500 text-black font-medium rounded-lg transition">Запустить</button>
            <button class="px-5 py-2.5 border border-red-200 text-red-600 hover:bg-red-50 rounded-lg transition">Остановить</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function closeDetail() {
  document.getElementById('campaignDetail').classList.add('hidden');
  document.getElementById('emptyState').classList.remove('hidden');
  document.querySelectorAll('.campaign-card').forEach(c => c.classList.remove('active'));
}

function createCampaign() {
  alert('Открывается форма создания новой кампании');
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
  renderCampaigns();
});