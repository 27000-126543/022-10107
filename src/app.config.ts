export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/skin-test/index',
    'pages/projects/index',
    'pages/guidance/index',
    'pages/reminders/index',
    'pages/summary/index',
    'pages/photo-upload/index',
    'pages/medical-history/index',
    'pages/companion/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#E89AB0',
    navigationBarTitleText: '医美初诊导诊',
    navigationBarTextStyle: 'white',
    backgroundColor: '#FFF5F7'
  },
  tabBar: {
    color: '#999999',
    selectedColor: '#E89AB0',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '首页问答'
      },
      {
        pagePath: 'pages/skin-test/index',
        text: '肤况自测'
      },
      {
        pagePath: 'pages/projects/index',
        text: '项目理解'
      },
      {
        pagePath: 'pages/guidance/index',
        text: '到店指引'
      },
      {
        pagePath: 'pages/reminders/index',
        text: '面诊提醒'
      }
    ]
  }
})
