import React, { useState } from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { companionReminders, preConsultationReminders } from '@/data/reminders';
import classnames from 'classnames';
import styles from './index.module.scss';

const CompanionPage: React.FC = () => {
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  const toggleCheck = (index: number) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedItems(newChecked);
  };

  const callPhone = () => {
    Taro.makePhoneCall({ phoneNumber: '400-888-8888' }).catch(err => {
      console.error('[Companion] 拨打电话失败', err);
    });
  };

  const importantReminders = preConsultationReminders
    .filter(r => r.important)
    .map(r => r.title);

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.title}>陪同人专属提醒</Text>
        <Text className={styles.subtitle}>感谢您陪同亲友前来面诊</Text>
      </View>

      <View className={styles.content}>
        <View className={styles.welcomeCard}>
          <Text className={styles.welcomeIcon}>👨‍👩‍👧</Text>
          <Text className={styles.welcomeTitle}>您好，陪同人！</Text>
          <Text className={styles.welcomeText}>
            感谢您陪同亲友前来面诊。您的支持和理解对她/他非常重要。
            以下是陪同人需要注意的事项，希望能帮助您更好地陪伴和支持。
          </Text>
        </View>

        <View className={styles.section}>
          <Text className={styles.sectionTitle}>
            <Text className={styles.sectionIcon}>💡</Text>
            陪同人职责
          </Text>
          <View className={styles.reminderList}>
            {companionReminders.map((reminder, index) => (
              <View key={index} className={styles.reminderItem}>
                <Text className={styles.reminderIcon}>
                  {reminder.split(' ')[0]}
                </Text>
                <Text className={styles.reminderText}>
                  {reminder.slice(reminder.indexOf(' ') + 1)}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.tipCard}>
          <Text className={styles.tipTitle}>📋 术前准备核对清单</Text>
          <Text className={styles.tipText}>
            请协助确认以下事项已准备妥当：
          </Text>
          <View className={styles.checkList}>
            {importantReminders.map((item, index) => (
              <View key={index} className={styles.checkItem} onClick={() => toggleCheck(index)}>
                <View className={classnames(styles.checkBox, checkedItems.has(index) && styles.checkBoxActive)} />
                <Text className={styles.checkText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.section}>
          <Text className={styles.sectionTitle}>
            <Text className={styles.sectionIcon}>🗣️</Text>
            帮助提问
          </Text>
          <Text style={{ fontSize: '26rpx', color: '#666', lineHeight: '1.8', marginBottom: '24rpx' }}>
            面诊时可以帮助亲友确认以下问题，或提醒她/他询问医生：
          </Text>
          <View className={styles.reminderList}>
            {[
              '这个项目的治疗过程是怎样的？需要多长时间？',
              '治疗后会有什么反应？需要多久恢复？',
              '治疗效果可以维持多久？需要做几次？',
              '治疗有什么风险或副作用？发生率是多少？',
              '整个治疗的费用是多少？有没有其他收费？',
              '术前术后有什么需要特别注意的事项？',
              '如果对效果不满意，有什么补救方案？'
            ].map((question, index) => (
              <View key={index} className={styles.reminderItem}>
                <Text className={styles.reminderIcon}>❓</Text>
                <Text className={styles.reminderText}>{question}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.section}>
          <Text className={styles.sectionTitle}>
            <Text className={styles.sectionIcon}>🏥</Text>
            术后护理提醒
          </Text>
          <View className={styles.reminderList}>
            {[
              { icon: '📅', text: '记好复诊时间，按时提醒亲友复诊' },
              { icon: '💊', text: '帮助保管药物，提醒按时用药' },
              { icon: '☀️', text: '提醒做好防晒，避免治疗部位暴晒' },
              { icon: '🍎', text: '准备清淡饮食，避免辛辣刺激食物' },
              { icon: '😴', text: '保证充足休息，避免剧烈运动' },
              { icon: '💧', text: '提醒多喝水，促进代谢恢复' },
              { icon: '📱', text: '保存医护人员联系方式，有问题及时咨询' }
            ].map((item, index) => (
              <View key={index} className={styles.reminderItem}>
                <Text className={styles.reminderIcon}>{item.icon}</Text>
                <Text className={styles.reminderText}>{item.text}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.contactCard}>
          <Text className={styles.contactTitle}>需要帮助？</Text>
          <Text className={styles.contactText}>
            如有任何疑问或需要帮助，请随时联系我们的工作人员。
          </Text>
          <Button className={styles.contactBtn} onClick={callPhone}>
            📞 联系前台 400-888-8888
          </Button>
        </View>

        <View style={{ height: '32rpx' }} />
      </View>
    </View>
  );
};

export default CompanionPage;
