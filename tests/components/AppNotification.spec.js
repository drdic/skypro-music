import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import AppNotification from '~/components/AppNotification.vue'
import { useNotifications } from '~/composables/useNotifications.js'

const notifications = useNotifications()

function mountNotification() {
  return mount(AppNotification, {
    global: { stubs: { Teleport: true } },
  })
}

function clearNotifications() {
  notifications.items.value.slice().forEach((item) => notifications.dismiss(item.id))
}

describe('AppNotification', () => {
  afterEach(() => {
    clearNotifications()
  })

  it('не показывает стек, если уведомлений нет', () => {
    const wrapper = mountNotification()

    expect(wrapper.find('.notification__stack').exists()).toBe(false)
    expect(wrapper.findAll('.notification')).toHaveLength(0)
  })

  it('показывает текст уведомления и класс типа по умолчанию', async () => {
    notifications.notify('Не удалось загрузить треки')
    const wrapper = mountNotification()
    await nextTick()

    const item = wrapper.find('.notification')
    expect(item.exists()).toBe(true)
    expect(item.classes()).toContain('notification_error')
    expect(item.find('.notification__text').text()).toBe('Не удалось загрузить треки')
  })

  it('показывает несколько уведомлений с разными типами', async () => {
    notifications.notify('Первое', 'error')
    notifications.notify('Второе', 'success')
    const wrapper = mountNotification()
    await nextTick()

    const items = wrapper.findAll('.notification')
    expect(items).toHaveLength(2)
    expect(items[0].classes()).toContain('notification_error')
    expect(items[1].classes()).toContain('notification_success')
    expect(items[1].find('.notification__text').text()).toBe('Второе')
  })

  it('скрывает уведомление после нажатия на кнопку закрытия', async () => {
    const id = notifications.notify('Есть ошибка')
    const wrapper = mountNotification()
    await nextTick()

    expect(wrapper.findAll('.notification')).toHaveLength(1)

    await wrapper.find('.notification__close').trigger('click')
    await nextTick()

    expect(wrapper.findAll('.notification')).toHaveLength(0)
    expect(wrapper.find('.notification__stack').exists()).toBe(false)
    expect(notifications.items.value.some((item) => item.id === id)).toBe(false)
  })

  it('обновляет список, когда уведомление закрывают извне', async () => {
    const id = notifications.notify('Сообщение')
    const wrapper = mountNotification()
    await nextTick()

    notifications.dismiss(id)
    await nextTick()

    expect(wrapper.find('.notification__stack').exists()).toBe(false)
  })
})
