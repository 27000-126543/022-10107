import React, { useState, useEffect } from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { floorInfos, mockQueueStatus, callMessages } from '@/data/floorMap';
import { generateQueueNumber } from '@/utils/consultation';
import { useConsultation } from '@/store/consultation';
import FloorMap from '@/components/FloorMap';
import classnames from 'classnames';
import styles from './index.module.scss';

const GuidancePage: React.FC = () => {
  const { state, dispatch } = useConsultation();
  const [queueStatus, setQueueStatus] = useState(mockQueueStatus);
  const [hasQueueNumber, setHasQueueNumber] = useState(false);

  useEffect(() => {
    if (state.queueNumber) {
      setHasQueueNumber(true);
    }
  }, [state.queueNumber]);

  const getQueueNumber = () => {
    const queueNumber = generateQueueNumber();
    const estimatedWaitTime = Math.floor(Math.random() * 30) + 15;

    dispatch({
      type: 'SET_QUEUE_INFO',
      payload: { queueNumber, estimatedWaitTime }
    });

    setQueueStatus(prev => ({
      ...prev,
      yourNumber: queueNumber,
      estimatedMinutes: estimatedWaitTime
    }));

    setHasQueueNumber(true);
    console.log('[Guidance] 获取排队号', { queueNumber, estimatedWaitTime });
    Taro.showToast({ title: '取号成功', icon: 'success' });
  };

  const refreshQueue = () => {
    const statuses: Array<'waiting' | 'calling' | 'serving'> = ['waiting', 'calling', 'serving'];
    const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
    const peopleAhead = Math.max(0, queueStatus.peopleAhead - Math.floor(Math.random() * 3));

    setQueueStatus(prev => ({
      ...prev,
      status: newStatus,
      peopleAhead,
      currentNumber: `A0${10 + Math.floor(Math.random() * 10)}`,
      estimatedMinutes: Math.max(5, prev.estimatedMinutes - 5)
    }));

    console.log('[Guidance] 刷新排队状态', { newStatus, peopleAhead });
    Taro.showToast({ title: '状态已更新', icon: 'none' });
  };

  const callNav = () => {
    Taro.openLocation({
      latitude: 39.9042,
      longitude: 116.4074,
      name: '美丽蜕变医美机构',
      address: '北京市朝阳区建国路88号',
      scale: 18
    }).catch(err => {
      console.error('[Guidance] 导航失败', err);
      Taro.showToast({ title: '导航功能暂不可用', icon: 'none' });
    });
  };

  const callPhone = () => {
    Taro.makePhoneCall({
      phoneNumber: '400-888-8888'
    }).catch(err => {
      console.error('[Guidance] 拨打电话失败', err);
    });
  };

  const goToCompanion = () => {
    Taro.navigateTo({ url: '/pages/companion/index' });
  };

  const statusText: Record<string, string> = {
    waiting: '等候中',
    calling: '叫号中',
    serving: '就诊中'
  };

  const facilities = [
    { icon: '☕', name: '咖啡吧' },
    { icon: '📚', name: '阅读区' },
    { icon: '🧸', name: '儿童区' },
    { icon: '🚗', name: '停车场' },
    { icon: '♿', name: '无障碍' },
    { icon: '📶', name: '免费WiFi' },
    { icon: '🔌', name: '充电' },
    { icon: '🧴', name: '卸妆区' }
  ];

  return (
    <View className={styles.page}>
      <View className={styles.queueCard}>
        <View className={styles.queueHeader}>
          <Text className={styles.queueTitle}>叫号状态</Text>
          <Text className={classnames(
            styles.queueStatus,
            queueStatus.status === 'calling' && styles.callingStatus
          )}>
            {statusText[queueStatus.status]}
          </Text>
        </View>

        {hasQueueNumber ? (
          <>
            <View className={styles.queueNumberWrap}>
              <Text className={styles.queueNumberLabel}>您的排队号</Text>
              <Text className={styles.queueNumber}>{queueStatus.yourNumber}</Text>
            </View>

            <View className={styles.queueInfo}>
              <View className={styles.queueInfoItem}>
                <Text className={styles.queueInfoValue}>{queueStatus.peopleAhead}</Text>
                <Text className={styles.queueInfoLabel}>前面等待</Text>
              </View>
              <View className={styles.queueInfoItem}>
                <Text className={styles.queueInfoValue}>{queueStatus.estimatedMinutes}</Text>
                <Text className={styles.queueInfoLabel}>预计等待(分钟)</Text>
              </View>
              <View className={styles.queueInfoItem}>
                <Text className={styles.queueInfoValue}>{queueStatus.currentNumber}</Text>
                <Text className={styles.queueInfoLabel}>当前叫号</Text>
              </View>
            </View>
          </>
        ) : (
          <View className={styles.queueNumberWrap}>
            <Text className={styles.queueNumberLabel}>还未取号</Text>
            <Button
              className={styles.refreshBtn}
              style={{
                background: 'rgba(255,255,255,0.95)',
                color: '#E89AB0',
                border: 'none',
                maxWidth: '400rpx',
                margin: '0 auto'
              }}
              onClick={getQueueNumber}
            >
              点击取号
            </Button>
          </View>
        )}
      </View>

      {hasQueueNumber && (
        <View className={styles.callMessage}>
          <Text className={styles.callMessageText}>
            {callMessages[queueStatus.status]}
          </Text>
        </View>
      )}

      <View className={styles.content}>
        <Text className={styles.sectionTitle}>
          <Text className={styles.sectionIcon}>🏥</Text>
          机构信息
        </Text>

        <View className={styles.clinicCard}>
          <View className={styles.clinicInfo}>
            <View className={styles.clinicIcon}>
              <Text>🏥</Text>
            </View>
            <View className={styles.clinicText}>
              <Text className={styles.clinicName}>美丽蜕变医美机构</Text>
              <Text className={styles.clinicAddress}>
                北京市朝阳区建国路88号SOHO现代城A座1-5层
              </Text>
            </View>
          </View>

          <View className={styles.actionBtns}>
            <Button className={styles.actionBtn} onClick={callNav}>
              <Text>🧭</Text>
              <Text>导航</Text>
            </Button>
            <Button className={styles.actionBtn} onClick={callPhone}>
              <Text>📞</Text>
              <Text>电话</Text>
            </Button>
            <Button className={classnames(styles.actionBtn, styles.btnPrimary)} onClick={goToCompanion}>
              <Text>👨‍👩‍👧</Text>
              <Text>陪同人</Text>
            </Button>
          </View>

          <View className={styles.facilities}>
            {facilities.map((item, index) => (
              <View key={index} className={styles.facilityItem}>
                <View className={styles.facilityIcon}>
                  <Text>{item.icon}</Text>
                </View>
                <Text className={styles.facilityText}>{item.name}</Text>
              </View>
            ))}
          </View>
        </View>

        <Text className={styles.sectionTitle}>
          <Text className={styles.sectionIcon}>🗺️</Text>
          楼层指引
        </Text>

        <FloorMap floors={floorInfos} defaultFloor={1} />

        <View className={styles.tipsCard}>
          <Text className={styles.tipsText}>
            💡 温馨提示：叫号后请及时前往对应楼层咨询室。如过号需要重新排号，请留意叫号提醒。如需帮助请拨打前台电话或询问现场工作人员。
          </Text>
        </View>

        {hasQueueNumber && (
          <Button className={styles.refreshBtn} onClick={refreshQueue}>
            🔄 刷新叫号状态
          </Button>
        )}
      </View>
    </View>
  );
};

export default GuidancePage;
