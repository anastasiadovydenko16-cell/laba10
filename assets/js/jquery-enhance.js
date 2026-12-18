/* ==========================================================================
   JQUERY-ENHANCE.JS — дополнительные элементы jQuery для сайта (ЛР № 10)
   1. Аккордеон FAQ (.slideToggle / .slideUp / .toggleClass)
   2. Валидация полей формы обратной связи по blur/input и живой счётчик символов
   3. Плавная прокрутка наверх по кнопке «Наверх ↑» в футере (.animate)
   ========================================================================== */
$(document).ready(function () {
  // 1. Аккордеон «Частые вопросы» с плавным раскрытием через slideToggle
  $('[data-jq-faq] .jq-faq__q').on('click', function () {
    const $item = $(this).closest('.jq-faq__item');
    const $answer = $item.find('.jq-faq__a');
    const isOpen = $item.hasClass('is-open');

    $item.siblings('.is-open').removeClass('is-open')
      .find('.jq-faq__q').attr('aria-expanded', 'false').end()
      .find('.jq-faq__a').stop(true, true).slideUp(220);

    $item.toggleClass('is-open', !isOpen);
    $(this).attr('aria-expanded', String(!isOpen));
    $answer.stop(true, true).slideToggle(240);
  });

  // 2. Валидация обязательных полей формы обратной связи по blur и input
  $('#fb-name, #fb-message').on('blur', function () {
    const isEmpty = $.trim($(this).val()) === '';
    $(this).toggleClass('is-invalid', isEmpty);
  }).on('input', function () {
    if ($.trim($(this).val()) !== '') {
      $(this).removeClass('is-invalid');
    }
  });

  // Живой счётчик символов в отзыве
  const $counter = $('[data-fb-counter]');
  $('#fb-message').on('input', function () {
    const len = $(this).val().length;
    const max = $(this).attr('maxlength') || 1500;
    $counter.text(len + ' / ' + max);
  });

  $('[data-feedback-form]').on('reset', function () {
    $('#fb-name, #fb-message').removeClass('is-invalid');
    $counter.text('0 / 1500');
  });

  // 3. Плавная прокрутка наверх по существующей ссылке «Наверх ↑» в футере
  $('.site-footer__top').on('click', function (event) {
    event.preventDefault();
    $('html, body').stop(true).animate({ scrollTop: 0 }, 500);
  });
});
