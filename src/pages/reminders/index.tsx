import React, { useState } from 'react';
import { View, Text, Button, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { preConsultationReminders, postConsultationReminders, tabooReminders } from '@/data/reminders';
import { Reminder } from '@/types';
import classnames from 'classnames';
import styles from './index.module.scss';

const RemindersPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pre' | 'post' | 'taboo'>('pre');
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const toggleCheck = (id: string) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(id)) {
      newChecked.delete(id);
    } else {
      newChecked.add(id);
    }
    setCheckedItems(newChecked);
  };

  const goToCompanion = () => {
    Taro.navigateTo({ url: '/pages/companion/index' });
  };

  const getReminders = (): Reminder[] => {
    switch (activeTab) {
      case 'pre':
        return preConsultationReminders;
      case 'post':
        return postConsultationReminders;
      case 'taboo':
        return tabooReminders;
      default:
        return [];
    }
  };

  const reminders = getReminders();

  const getIconClass = () => {
    switch (activeTab) {
      case 'pre':
        return styles.preIcon;
      case 'post':
        return styles.postIcon;
      case 'taboo':
        return styles.tabooIcon;
      default:
        return '';
    }
  };

  const getIconEmoji = () => {
    switch (activeTab) {
      case 'pre':
        return '📋';
      case 'post':
        return '💚';
      case 'taboo':
        return '🚫';
      default:
        return '📝';
    }
  };

  const tabInfo = {
    pre: { title: '术前准备', icon: '📋' },
    post: { title: '术后护理', icon: '💚' },
    taboo: { title: '禁忌人群', icon: '🚫' }
  };

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.title}>面诊提醒</Text>
        <Text className={styles.subtitle}>
          术前术后注意事项，帮助您安全变美，建议陪同人一起查看
        </Text>
      </View>

      <View className={styles.content}>
        <ScrollView scrollX className={styles.tabs}>
          {(Object.keys(tabInfo) as Array<'pre' | 'post' | 'taboo'>).map(key => (
            <Button
              key={key}
              className={classnames(styles.tabBtn, activeTab === key && styles.tabActive)}
              onClick={() => setActiveTab(key)}
            >
              {tabInfo[key].icon} {tabInfo[key].title}
            </Button>
          ))}
        </ScrollView>

        {activeTab === 'pre' && (
          <View className={styles.tipBox}>
            <Text className={styles.tipTitle}>
              <Text>💡</Text>
              面诊前准备清单
            </Text>
            <Text className={styles.tipContent}>
              建议您在面诊前完成以下准备，让面诊更高效。可以勾选已完成的项目。
            </Text>
            <View className={styles.checkList}>
              {preConsultationReminders.filter(r => r.important).map(item => (
                <View key={item.id} className={styles.checkItem} onClick={() => toggleCheck(item.id)}>
                  <View className={classnames(styles.checkBox, checkedItems.has(item.id) && styles.checkBoxActive)} />
                  <Text className={styles.checkText}>{item.title}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {reminders.length === 0 ? (
          <View className={styles.emptyState}>
            <Text className={styles.emptyIcon}>📭</Text>
            <Text className={styles.emptyText}>暂无相关提醒</Text>
          </View>
        ) : (
          reminders.map(reminder => (
            <View key={reminder.id} className={styles.reminderCard}>
              {reminder.important && (
                <View className={styles.importantBadge}>重要</View>
              )}
              <View className={styles.reminderHeader}>
                <View className={classnames(styles.reminderIcon, getIconClass())}>
                  <Text>{getIconEmoji()}</Text>
                </View>
                <View className={styles.reminderTitleWrap}>
                  <Text className={styles.reminderTitle}>{reminder.title}</Text>
                </View>
              </View>
              <Text className={styles.reminderContent}>{reminder.content}</Text>
            </View>
          ))
        )}

        <Text className={styles.sectionTitle}>
          <Text className={styles.sectionIcon}>👨‍👩‍👧</Text>
          陪同人专属
        </Text>

        <View className={styles.reminderCard}>
          <View className={styles.reminderHeader}>
            <View className={classnames(styles.reminderIcon, styles.preIcon)}>
              <Text>👨‍👩‍👧</Text>
            </View>
            <View className={styles.reminderTitleWrap}>
              <Text className={styles.reminderTitle}>陪同人查看提醒</Text>
            </View>
          </View>
          <Text className={styles.reminderContent}>
            如果您有陪同人，请让他们也查看这些注意事项。陪同人可以帮助记录医生建议、提醒术后护理、在恢复期间给予支持。
          </Text>
          <Button className={styles.actionBtn} onClick={goToCompanion}>
            查看陪同人专属提醒 →
          </Button>
        </View>

        <Text className={styles.sectionTitle}>
          <Text className={styles.sectionIcon}>📞</Text>
          紧急联系
        </Text>

        <View className={styles.reminderCard}>
          <View className={styles.reminderHeader}>
            <View className={classnames(styles.reminderIcon, styles.tabooIcon)}>
              <Text>📞</Text>
            </View>
            <View className={styles.reminderTitleWrap}>
              <Text className={styles.reminderTitle}>如有不适，请及时联系</Text>
            </View>
          </View>
          <Text className={styles.reminderContent}>
            面诊或治疗后，如果出现严重不适、异常肿胀、持续疼痛等情况，请立即联系我们的医护人员。24小时服务热线：400-888-8888
          </Text>
          <Button
            className={classnames(styles.actionBtn, styles.secondaryBtn)}
            onClick={() => {
              Taro.makePhoneCall({ phoneNumber: '400-888-8888' }).catch(console.error);
            }}
          >
            📞 拨打电话
          </Button>
        </View>
      </View>
    </View>
  );
};

export default RemindersPage;
