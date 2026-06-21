import React, { useState } from 'react';
import { View, Text, Button, Input, Textarea } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useConsultation } from '@/store/consultation';
import classnames from 'classnames';
import styles from './index.module.scss';

const MedicalHistoryPage: React.FC = () => {
  const { state, dispatch } = useConsultation();

  const [medicationInput, setMedicationInput] = useState('');
  const [surgeryInput, setSurgeryInput] = useState('');
  const [allergyInput, setAllergyInput] = useState('');
  const [diseaseInput, setDiseaseInput] = useState('');
  const [notes, setNotes] = useState(state.medicalHistory.additionalNotes);

  const quickMedications = ['阿司匹林', '维生素E', '鱼油', '避孕药', '抗凝血药', '激素'];
  const quickAllergies = ['青霉素', '头孢', '麻药', '海鲜', '花粉', '化妆品'];
  const quickDiseases = ['高血压', '糖尿病', '心脏病', '肝病', '肾病', '甲状腺疾病'];

  const toggleQuickItem = (
    type: 'recentMedications' | 'allergies' | 'chronicDiseases',
    value: string
  ) => {
    const current = state.medicalHistory[type] as string[];
    let newValue: string[];

    if (current.includes(value)) {
      newValue = current.filter(v => v !== value);
    } else {
      newValue = [...current, value];
    }

    dispatch({ type: 'SET_MEDICAL_HISTORY', payload: { [type]: newValue } });
    console.log('[MedicalHistory] 切换快捷选项', { type, value, newValue });
  };

  const addItem = (
    type: 'recentMedications' | 'recentSurgeries' | 'allergies' | 'chronicDiseases',
    value: string,
    inputSetter: React.Dispatch<React.SetStateAction<string>>
  ) => {
    if (!value.trim()) {
      Taro.showToast({ title: '请输入内容', icon: 'none' });
      return;
    }

    const current = state.medicalHistory[type] as string[];
    if (current.includes(value.trim())) {
      Taro.showToast({ title: '已添加', icon: 'none' });
      return;
    }

    dispatch({ type: 'SET_MEDICAL_HISTORY', payload: { [type]: [...current, value.trim()] } });
    inputSetter('');
    console.log('[MedicalHistory] 添加项目', { type, value });
  };

  const removeItem = (
    type: 'recentMedications' | 'recentSurgeries' | 'allergies' | 'chronicDiseases',
    value: string
  ) => {
    const current = state.medicalHistory[type] as string[];
    dispatch({ type: 'SET_MEDICAL_HISTORY', payload: { [type]: current.filter(v => v !== value) } });
  };

  const handleSave = () => {
    dispatch({ type: 'SET_MEDICAL_HISTORY', payload: { additionalNotes: notes } });
    console.log('[MedicalHistory] 保存健康信息', { data: state.medicalHistory });
    Taro.showToast({ title: '保存成功', icon: 'success' });
    setTimeout(() => {
      Taro.navigateBack();
    }, 1000);
  };

  const renderAddedItems = (
    type: 'recentMedications' | 'recentSurgeries' | 'allergies' | 'chronicDiseases'
  ) => {
    const items = state.medicalHistory[type] as string[];
    if (items.length === 0) return null;

    return (
      <View className={styles.addedList}>
        {items.map((item, index) => (
          <View key={index} className={styles.addedItem}>
            <Text className={styles.addedText}>{item}</Text>
            <Button className={styles.removeBtn} onClick={() => removeItem(type, item)}>
              ×
            </Button>
          </View>
        ))}
      </View>
    );
  };

  return (
    <View className={styles.page}>
      <View className={styles.content}>
        <View className={styles.warningCard}>
          <Text className={styles.warningTitle}>⚠️ 重要提示</Text>
          <Text className={styles.warningText}>
            请如实填写以下信息，某些药物或疾病可能会影响医美治疗的安全性。如有隐瞒，可能会带来健康风险。
          </Text>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionIcon}>
              <Text>💊</Text>
            </View>
            <Text className={styles.sectionTitle}>近期用药</Text>
          </View>

          <Text className={styles.inputLabel}>快速选择（可多选）</Text>
          <View className={styles.quickTags}>
            {quickMedications.map(med => (
              <Button
                key={med}
                className={classnames(
                  styles.quickTag,
                  state.medicalHistory.recentMedications.includes(med) && styles.quickTagActive
                )}
                onClick={() => toggleQuickItem('recentMedications', med)}
              >
                {med}
              </Button>
            ))}
          </View>

          <Text className={styles.inputLabel}>其他药物（手动添加）</Text>
          <Input
            className={styles.inputField}
            placeholder='输入药物名称，按回车添加'
            value={medicationInput}
            onInput={e => setMedicationInput(e.detail.value)}
            onConfirm={() => addItem('recentMedications', medicationInput, setMedicationInput)}
          />
          <Button
            className={classnames(styles.quickTag, styles.quickTagActive)}
            onClick={() => addItem('recentMedications', medicationInput, setMedicationInput)}
          >
            + 添加
          </Button>

          {renderAddedItems('recentMedications')}
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionIcon}>
              <Text>🏥</Text>
            </View>
            <Text className={styles.sectionTitle}>近期手术史</Text>
          </View>

          <Text className={styles.inputLabel}>近6个月内的手术（手动添加）</Text>
          <Input
            className={styles.inputField}
            placeholder='输入手术名称，如：双眼皮手术'
            value={surgeryInput}
            onInput={e => setSurgeryInput(e.detail.value)}
            onConfirm={() => addItem('recentSurgeries', surgeryInput, setSurgeryInput)}
          />
          <Button
            className={classnames(styles.quickTag, styles.quickTagActive)}
            onClick={() => addItem('recentSurgeries', surgeryInput, setSurgeryInput)}
          >
            + 添加
          </Button>

          {renderAddedItems('recentSurgeries')}
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionIcon}>
              <Text>⚠️</Text>
            </View>
            <Text className={styles.sectionTitle}>过敏史</Text>
          </View>

          <Text className={styles.inputLabel}>快速选择（可多选）</Text>
          <View className={styles.quickTags}>
            {quickAllergies.map(allergy => (
              <Button
                key={allergy}
                className={classnames(
                  styles.quickTag,
                  state.medicalHistory.allergies.includes(allergy) && styles.quickTagActive
                )}
                onClick={() => toggleQuickItem('allergies', allergy)}
              >
                {allergy}
              </Button>
            ))}
          </View>

          <Text className={styles.inputLabel}>其他过敏（手动添加）</Text>
          <Input
            className={styles.inputField}
            placeholder='输入过敏原名称'
            value={allergyInput}
            onInput={e => setAllergyInput(e.detail.value)}
            onConfirm={() => addItem('allergies', allergyInput, setAllergyInput)}
          />
          <Button
            className={classnames(styles.quickTag, styles.quickTagActive)}
            onClick={() => addItem('allergies', allergyInput, setAllergyInput)}
          >
            + 添加
          </Button>

          {renderAddedItems('allergies')}
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionIcon}>
              <Text>❤️</Text>
            </View>
            <Text className={styles.sectionTitle}>慢性疾病</Text>
          </View>

          <Text className={styles.inputLabel}>快速选择（可多选）</Text>
          <View className={styles.quickTags}>
            {quickDiseases.map(disease => (
              <Button
                key={disease}
                className={classnames(
                  styles.quickTag,
                  state.medicalHistory.chronicDiseases.includes(disease) && styles.quickTagActive
                )}
                onClick={() => toggleQuickItem('chronicDiseases', disease)}
              >
                {disease}
              </Button>
            ))}
          </View>

          <Text className={styles.inputLabel}>其他疾病（手动添加）</Text>
          <Input
            className={styles.inputField}
            placeholder='输入疾病名称'
            value={diseaseInput}
            onInput={e => setDiseaseInput(e.detail.value)}
            onConfirm={() => addItem('chronicDiseases', diseaseInput, setDiseaseInput)}
          />
          <Button
            className={classnames(styles.quickTag, styles.quickTagActive)}
            onClick={() => addItem('chronicDiseases', diseaseInput, setDiseaseInput)}
          >
            + 添加
          </Button>

          {renderAddedItems('chronicDiseases')}
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionIcon}>
              <Text>📝</Text>
            </View>
            <Text className={styles.sectionTitle}>其他备注</Text>
          </View>

          <Text className={styles.inputLabel}>其他需要告知医生的信息</Text>
          <Textarea
            className={styles.textArea}
            placeholder='如：正在备孕、怀孕、哺乳期，或其他特殊情况...'
            value={notes}
            onInput={e => setNotes(e.detail.value)}
            maxlength={500}
            autoHeight
          />
        </View>
      </View>

      <View className={styles.bottomBar}>
        <Button className={styles.btnSecondary} onClick={() => Taro.navigateBack()}>
          取消
        </Button>
        <Button className={styles.btnPrimary} onClick={handleSave}>
          保存信息
        </Button>
      </View>
    </View>
  );
};

export default MedicalHistoryPage;
