import React, { useState } from 'react';
import { View, Text, Button, Textarea } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useConsultation } from '@/store/consultation';
import { beautyGoals } from '@/data/beautyGoals';
import { analyzeConsultation } from '@/utils/consultation';
import PhotoUpload from '@/components/PhotoUpload';
import ResultCard from '@/components/ResultCard';
import styles from './index.module.scss';
import classnames from 'classnames';

const SkinTestPage: React.FC = () => {
  const { state, dispatch } = useConsultation();
  const [isCompleted, setIsCompleted] = useState(false);

  const handleGoalToggle = (goalId: string) => {
    const currentGoals = state.beautyGoals;
    let newGoals: string[];

    if (currentGoals.includes(goalId)) {
      newGoals = currentGoals.filter(id => id !== goalId);
    } else {
      newGoals = [...currentGoals, goalId];
    }

    dispatch({ type: 'SET_BEAUTY_GOALS', payload: newGoals });
    console.log('[SkinTest] 选择变美目标', newGoals);
  };

  const handleSensitiveToggle = () => {
    dispatch({
      type: 'SET_SKIN_CONDITION',
      payload: { isSensitive: !state.skinCondition.isSensitive }
    });
  };

  const handleAcneToggle = () => {
    dispatch({
      type: 'SET_SKIN_CONDITION',
      payload: { hasAcne: !state.skinCondition.hasAcne }
    });
  };

  const handleAcneLevel = (level: 'mild' | 'moderate' | 'severe') => {
    dispatch({ type: 'SET_SKIN_CONDITION', payload: { acneLevel: level } });
  };

  const handlePhotoUpload = (type: 'front' | 'sideLeft' | 'sideRight', url: string) => {
    dispatch({ type: 'SET_PHOTO', payload: { type, url } });
  };

  const handlePhotoRemove = (type: 'front' | 'sideLeft' | 'sideRight') => {
    dispatch({ type: 'SET_PHOTO', payload: { type, url: null } });
  };

  const handleOtherConcerns = (e: any) => {
    const value = e.detail.value;
    dispatch({
      type: 'SET_SKIN_CONDITION',
      payload: { otherConcerns: value ? [value] : [] }
    });
  };

  const goToMedicalHistory = () => {
    Taro.navigateTo({ url: '/pages/medical-history/index' });
  };

  const goToPhotoUpload = () => {
    Taro.navigateTo({ url: '/pages/photo-upload/index' });
  };

  const goToProjects = () => {
    Taro.switchTab({ url: '/pages/projects/index' });
  };

  const goToSummary = () => {
    Taro.navigateTo({ url: '/pages/summary/index' });
  };

  const handleSubmit = () => {
    setIsCompleted(true);
    const result = analyzeConsultation(state);
    console.log('[SkinTest] 肤况自测完成', { result });
    Taro.showToast({ title: '提交成功', icon: 'success' });
  };

  const handleReset = () => {
    dispatch({ type: 'RESET' });
    setIsCompleted(false);
  };

  const canSubmit = () => {
    return state.beautyGoals.length > 0;
  };

  const selectedGoalLabels = state.beautyGoals
    .map(id => beautyGoals.find(g => g.id === id)?.title)
    .filter(Boolean)
    .join('、');

  if (isCompleted) {
    const result = analyzeConsultation(state);

    return (
      <View className={styles.page}>
        <View className={styles.content} style={{ paddingTop: '32rpx' }}>
          <View className={styles.completedCard}>
            <Text className={styles.completedIcon}>✨</Text>
            <Text className={styles.completedTitle}>肤况自测完成</Text>
            <Text className={styles.completedDesc}>
              您的肤况信息已保存，医生面诊时会参考这些信息为您制定个性化方案。
            </Text>
          </View>

          <View className={styles.section}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.sectionIcon}>📋</Text>
              您的信息摘要
            </Text>
            <View className={styles.summaryBox}>
              <View className={styles.summaryRow}>
                <Text className={styles.summaryLabel}>变美目标</Text>
                <Text className={styles.summaryValue}>{selectedGoalLabels || '未选择'}</Text>
              </View>
              <View className={styles.summaryRow}>
                <Text className={styles.summaryLabel}>敏感肌</Text>
                <Text className={styles.summaryValue}>{state.skinCondition.isSensitive ? '是' : '否'}</Text>
              </View>
              <View className={styles.summaryRow}>
                <Text className={styles.summaryLabel}>痘痘情况</Text>
                <Text className={styles.summaryValue}>
                  {state.skinCondition.hasAcne
                    ? `有 (${state.skinCondition.acneLevel === 'mild' ? '轻度' : state.skinCondition.acneLevel === 'moderate' ? '中度' : state.skinCondition.acneLevel === 'severe' ? '重度' : '未选择程度'})`
                    : '无'}
                </Text>
              </View>
              <View className={styles.summaryRow}>
                <Text className={styles.summaryLabel}>照片上传</Text>
                <Text className={styles.summaryValue}>
                  {Object.values(state.photos).filter(Boolean).length}/3 张
                </Text>
              </View>
            </View>
          </View>

          {result.doctorJudgementItems.length > 0 && (
            <ResultCard
              icon='⚠️'
              title='需要医生面诊确认'
              content='以下内容需要医生面诊后才能确定，请在面诊时与医生详细沟通。'
              type='warning'
            />
          )}

          {result.suggestedCategories.length > 0 && (
            <View className={styles.section}>
              <Text className={styles.sectionTitle}>
                <Text className={styles.sectionIcon}>💡</Text>
                可能涉及的项目类别
              </Text>
              {result.suggestedCategories.map(cat => (
                <View key={cat.id} style={{ marginBottom: '16rpx' }}>
                  <Text style={{ fontSize: '28rpx', fontWeight: '600', color: '#2D2D2D', display: 'block', marginBottom: '8rpx' }}>
                    {cat.name}
                  </Text>
                  <Text style={{ fontSize: '26rpx', color: '#666', lineHeight: '1.6' }}>
                    {cat.description}
                  </Text>
                </View>
              ))}
            </View>
          )}

          <Button className={classnames(styles.actionBtn, styles.primaryAction)} onClick={goToProjects}>
            了解项目详情 →
          </Button>

          <Button className={styles.actionBtn} onClick={goToSummary}>
            查看完整初诊摘要
          </Button>

          <Button className={styles.actionBtn} onClick={handleReset}>
            重新填写
          </Button>
        </View>
      </View>
    );
  }

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.title}>肤况自测</Text>
        <Text className={styles.subtitle}>帮助医生更全面地了解您的皮肤状况</Text>
      </View>

      <View className={styles.content}>
        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.sectionIcon}>🎯</Text>
              选择变美目标
            </Text>
            <Text className={styles.sectionDesc}>可多选，选择您最想改善的问题</Text>
          </View>
          <View className={styles.goalsGrid}>
            {beautyGoals.map(goal => (
              <Button
                key={goal.id}
                className={classnames(styles.goalCard, state.beautyGoals.includes(goal.id) && styles.goalSelected)}
                onClick={() => handleGoalToggle(goal.id)}
              >
                <Text className={styles.goalIcon}>{goal.icon}</Text>
                <Text className={styles.goalTitle}>{goal.title}</Text>
                <Text className={styles.goalDesc}>{goal.description}</Text>
              </Button>
            ))}
          </View>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.sectionIcon}>🔍</Text>
              肤况勾选
            </Text>
            <Text className={styles.sectionDesc}>请如实勾选，这对制定方案很重要</Text>
          </View>
          <View className={styles.checkRow}>
            <Button
              className={classnames(styles.checkItem, state.skinCondition.isSensitive && styles.checkSelected)}
              onClick={handleSensitiveToggle}
            >
              <Text className={styles.checkIcon}>🛡️</Text>
              <Text className={styles.checkLabel}>敏感肌</Text>
            </Button>
            <Button
              className={classnames(styles.checkItem, state.skinCondition.hasAcne && styles.checkSelected)}
              onClick={handleAcneToggle}
            >
              <Text className={styles.checkIcon}>💚</Text>
              <Text className={styles.checkLabel}>有痘痘</Text>
            </Button>
          </View>

          {state.skinCondition.hasAcne && (
            <View className={styles.acneLevel}>
              <Text className={styles.acneTitle}>痘痘严重程度</Text>
              <View className={styles.acneOptions}>
                <Button
                  className={classnames(styles.acneBtn, state.skinCondition.acneLevel === 'mild' && styles.acneBtnActive)}
                  onClick={() => handleAcneLevel('mild')}
                >
                  轻度
                </Button>
                <Button
                  className={classnames(styles.acneBtn, state.skinCondition.acneLevel === 'moderate' && styles.acneBtnActive)}
                  onClick={() => handleAcneLevel('moderate')}
                >
                  中度
                </Button>
                <Button
                  className={classnames(styles.acneBtn, state.skinCondition.acneLevel === 'severe' && styles.acneBtnActive)}
                  onClick={() => handleAcneLevel('severe')}
                >
                  重度
                </Button>
              </View>
            </View>
          )}

          <View className={styles.infoTip}>
            <Text className={styles.infoTipText}>
              💡 如果您不清楚自己是否是敏感肌，可以回想一下：换季时皮肤是否容易泛红发痒？使用新护肤品时是否容易过敏？如果是，大概率是敏感肌。
            </Text>
          </View>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.sectionIcon}>📸</Text>
              素颜照片
            </Text>
            <Text className={styles.sectionDesc}>上传清晰的素颜照，帮助医生远程评估</Text>
          </View>
          <PhotoUpload
            photos={state.photos}
            onUpload={handlePhotoUpload}
            onRemove={handlePhotoRemove}
          />
          <Button className={styles.linkBtn} onClick={goToPhotoUpload}>
            上传更多照片 →
          </Button>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.sectionIcon}>💊</Text>
              健康信息
            </Text>
            <Text className={styles.sectionDesc}>用药史和手术史对医美项目很重要</Text>
          </View>
          <Button className={styles.linkBtn} onClick={goToMedicalHistory}>
            填写用药与手术史 →
          </Button>
          <View className={styles.infoTip}>
            <Text className={styles.infoTipText}>
              ⚠️ 请务必如实填写，有些药物可能会影响医美治疗的安全性。
            </Text>
          </View>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.sectionIcon}>✍️</Text>
              其他困扰
            </Text>
            <Text className={styles.sectionDesc}>还有其他想告诉医生的吗？</Text>
          </View>
          <Textarea
            className={styles.textArea}
            placeholder='比如：我之前做过激光，感觉皮肤变薄了...'
            value={state.skinCondition.otherConcerns[0] || ''}
            onInput={handleOtherConcerns}
            maxlength={500}
            autoHeight
          />
        </View>
      </View>

      <View className={styles.bottomBar}>
        <Button
          className={styles.submitBtn}
          onClick={handleSubmit}
          disabled={!canSubmit()}
        >
          完成肤况自测
        </Button>
      </View>
    </View>
  );
};

export default SkinTestPage;
