import { useEffect } from 'react';
import { useDidShow, useDidHide } from '@tarojs/taro';
import { ConsultationProvider } from './store/consultation';
import './app.scss';

function App(props) {
  useEffect(() => {});

  useDidShow(() => {});

  useDidHide(() => {});

  return (
    <ConsultationProvider>
      {props.children}
    </ConsultationProvider>
  );
}

export default App;
