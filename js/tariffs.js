$(document).ready(function() {
    // Курсы валют (70 рублей за 1 доллар, евро считаем через доллар)
    const exchangeRates = {
        rub: 1,           // 1 рубль = 1 рубль
        usd: 70,          // 1 доллар = 70 рублей
        eur: 75           // 1 евро = 75 рублей (примерно)
    };
    
    // Цены в рублях для каждого тарифа
    const tariffPrices = {
        'tariff1': {
            old: 7990,
            new: 4990
        },
        'tariff2': {
            old: 9990,
            new: 5990
        },
        'tariff3': {
            old: 22980,
            new: 15990
        }
    };
    
    // Текущая выбранная валюта
    let currentCurrency = 'rub';
    
    // Функция конвертации цены
    function convertPrice(priceInRubles, currency) {
        if (currency === 'rub') {
            return priceInRubles;
        }
        // Конвертируем и округляем до 2 знаков
        return (priceInRubles / exchangeRates[currency]).toFixed(2);
    }
    
    // Функция получения символа валюты
    function getCurrencySymbol(currency) {
        const symbols = {
            'rub': '₽',
            'usd': '$',
            'eur': '€'
        };
        return symbols[currency] || '₽';
    }
    
    // Функция обновления цен
    function updatePrices(currency) {
        // Обновляем все карточки
        $('.tariff-card').each(function(index) {
            const cardIndex = index + 1;
            const prices = tariffPrices[`tariff${cardIndex}`];
            
            if (prices) {
                // Конвертируем цены
                const oldPrice = convertPrice(prices.old, currency);
                const newPrice = convertPrice(prices.new, currency);
                const symbol = getCurrencySymbol(currency);
                
                // Обновляем DOM
                $(this).find('.old-price').html(`${oldPrice} ${symbol}`);
                $(this).find('.new-price .currency').text(symbol);
                $(this).find('.new-price').html(`${newPrice} <span class="currency">${symbol}</span>`);
                
                // Обновляем долларовую цену (всегда показываем в долларах для сравнения)
                if (currency !== 'usd') {
                    const dollarPrice = convertPrice(prices.new, 'usd');
                    $(this).find('.dollar-amount').text(dollarPrice);
                } else {
                    $(this).find('.dollar-amount').text(newPrice);
                }
            }
        });
        
        // Обновляем активную кнопку
        $('.currency-switch .btn').removeClass('active');
        $(`.currency-switch .btn[data-currency="${currency}"]`).addClass('active');
        
        // Сохраняем текущую валюту
        currentCurrency = currency;
        
        // Сохраняем в localStorage
        localStorage.setItem('preferredCurrency', currency);
    }
    
    // Обработчик кликов по кнопкам валют
    $('.currency-switch .btn').on('click', function() {
        const currency = $(this).data('currency');
        updatePrices(currency);
    });
    
    // Инициализация при загрузке страницы
    function init() {
        // Проверяем сохраненную валюту
        const savedCurrency = localStorage.getItem('preferredCurrency');
        
        // Устанавливаем валюту по умолчанию
        if (savedCurrency && ['rub', 'usd', 'eur'].includes(savedCurrency)) {
            updatePrices(savedCurrency);
        } else {
            updatePrices('rub'); // По умолчанию рубли
        }
    }
    
    // Запускаем инициализацию
    init();
    
    // Дополнительно: можно добавить автоматическое обновление курса
    // (это пример, можно подключить реальный API)
    function updateExchangeRates() {
        // Здесь можно подключить API для получения реальных курсов
        // Например: https://api.exchangerate-api.com/v4/latest/RUB
        console.log('Курсы валют можно обновлять через API');
    }
});