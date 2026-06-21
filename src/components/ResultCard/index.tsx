import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';

interface ResultCardProps {
  icon: string;
  title: string;
  subtitle?: string;
  content: string;
  type?: 'info' | 'warning' | 'success';
  tags?: string[];
}

const ResultCard: React.FC<ResultCardProps> = ({
  icon,
  title,
  subtitle,
  content,
  type = 'info',
  tags
}) => {
  return (
    <View className={styles.card}>
      <View className={styles.header}>
        <View className={classnames(styles.icon, styles[type])}>
          <Text>{icon}</Text>
        </View>
        <View className={styles.titleWrap}>
          <Text className={styles.title}>{title}</Text>
          {subtitle && <Text className={styles.subtitle}>{subtitle}</Text>}
        </View>
      </View>
      <View className={styles.divider} />
      <Text className={styles.content}>{content}</Text>
      {tags && tags.length > 0 && (
        <View style={{ marginTop: '24rpx' }}>
          {tags.map((tag, index) => (
            <Text key={index} className={styles.tag}>{tag}</Text>
          ))}
        </View>
      )}
    </View>
  );
};

export default ResultCard;
