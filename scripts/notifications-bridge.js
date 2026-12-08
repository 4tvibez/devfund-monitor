import { LocalNotifications } from '@capacitor/local-notifications';

const DAILY_ID = 73001;
const TEST_ID = 73002;

async function ensureChannel() {
  await LocalNotifications.createChannel({
    id: 'devfund-savings-reminders',
    name: 'Savings reminders',
    description: 'Daily reminders to record savings in DevFund Monitor',
    importance: 4,
    visibility: 1
  });
}
async function checkPermissions() {
  return LocalNotifications.checkPermissions();
}
async function requestPermissions() {
  return LocalNotifications.requestPermissions();
}
async function scheduleDaily(time) {
  const [hour, minute] = String(time || '19:00').split(':').map(Number);
  if (!Number.isInteger(hour) || hour < 0 || hour > 23 || !Number.isInteger(minute) || minute < 0 || minute > 59) {
    throw new Error('Choose a valid reminder time.');
  }
  await ensureChannel();
  await LocalNotifications.cancel({ notifications: [{ id: DAILY_ID }] });
  await LocalNotifications.schedule({
    notifications: [{
      id: DAILY_ID,
      title: 'DevFund Monitor',
      body: 'Time to record your GH₵5 daily savings. Every small step counts!',
      schedule: { on: { hour, minute }, allowWhileIdle: true },
      channelId: 'devfund-savings-reminders',
      extra: { kind: 'daily-savings-reminder' }
    }]
  });
}
async function cancelDaily() {
  await LocalNotifications.cancel({ notifications: [{ id: DAILY_ID }] });
}
async function sendTest() {
  await ensureChannel();
  await LocalNotifications.schedule({
    notifications: [{
      id: TEST_ID,
      title: 'DevFund Monitor',
      body: 'Notifications are working on this phone.',
      schedule: { at: new Date(Date.now() + 1500) },
      channelId: 'devfund-savings-reminders'
    }]
  });
}
window.DevFundNotifications = { checkPermissions, requestPermissions, scheduleDaily, cancelDaily, sendTest };
window.dispatchEvent(new Event('devfund-notifications-ready'));
