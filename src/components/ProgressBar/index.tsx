import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  const percent = Math.min(100, Math.round((currentStep / totalSteps) * 100));

  return (
    <View className={styles.container}>
      <View className={styles.label}>
        <Text className={styles.stepText}>第 {currentStep} / {totalSteps} 步</Text>
        <Text className={styles.percentText}>{percent}%</Text>
      </View>
      <View className={styles.bar}>
        <View className={styles.fill} style={{ width: `${percent}%` }} />
      </View>
    </View>
  );
};

export default ProgressBar;
