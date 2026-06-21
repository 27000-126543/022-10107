import React from 'react';
import { View, Text, Button } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';

interface OptionCardProps {
  label: string;
  hint?: string;
  icon?: string;
  selected?: boolean;
  onClick?: () => void;
  showCheckbox?: boolean;
}

const OptionCard: React.FC<OptionCardProps> = ({
  label,
  hint,
  icon,
  selected = false,
  onClick,
  showCheckbox = false
}) => {
  return (
    <Button
      className={classnames(styles.card, selected && styles.selected)}
      onClick={onClick}
    >
      {icon && <Text className={styles.icon}>{icon}</Text>}
      <View className={styles.content}>
        <Text className={styles.label}>{label}</Text>
        {hint && <Text className={styles.hint}>{hint}</Text>}
      </View>
      {showCheckbox && (
        <View className={classnames(styles.checkbox, selected && styles.checkboxSelected)} />
      )}
    </Button>
  );
};

export default OptionCard;
