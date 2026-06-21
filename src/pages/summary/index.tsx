import React from 'react';
import { View, Text, Button, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useConsultation } from '@/store/consultation';
import { analyzeConsultation, getFirstAnswerFeedback } from '@/utils/consultation';
import { beautyGoals } from '@/data/beautyGoals';
import styles from './index.module.scss';

const SummaryPage: React.FC = () => {
  const { state } = useConsultation();
  const result = analyzeConsultation(state);
  const feedback = getFirstAnswerFeedback(state);

  const selectedGoals = state.beautyGoals
    .map(id => beautyGoals.find(g => g.id === id)?.title)
    .filter(Boolean);

  const q1Answer = state.answers['q1'] as string;
  const q1Label = {
    skin: '皮肤变差',
    antiaging: '想变年轻',
    features: '五官微调',
    body: '身材管理',
    unknown: '还不太清楚'
  }[q1Answer] || '未填写';

  const q2Answer = state.answers['q2'] as string;
  const q2Label = {
    less_than_month: '不到1个月',
    '1_6_months': '1-6个月',
    '6_12_months': '6个月-1年',
    more_than_year: '1年以上'
  }[q2Answer] || '未填写';

  const q3Answer = state.answers['q3'] as string[];
  const q3Labels: Record<string, string> = {
    skincare: '护肤品保养',
    beauty_salon: '美容院护理',
    aesthetic: '医美项目',
    supplements: '口服保健品',
    none: '什么都没试过'
  };
  const q3Display = q3Answer?.map(a => q3Labels[a] || a).join('、') || '未填写';

  const q4Answer = state.answers['q4'] as string;
  const q5Answer = state.answers['q5'] as string;
  const q5Label = {
    natural: '自然改善',
    obvious: '明显变化',
    not_sure: '先看看再说'
  }[q5Answer] || '未填写';

  const handleShare = () => {
    Taro.showToast({ title: '摘要已生成', icon: 'success' });
    console.log('[Summary] 分享初诊摘要', { summary: result.summary });
  };

  const handleBack = () => {
    Taro.navigateBack();
  };

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.title}>初诊摘要</Text>
        <Text className={styles.subtitle}>
          此摘要将提供给咨询师和医生参考，请确认信息准确
        </Text>
      </View>

      <View className={styles.content}>
        <View className={styles.card}>
          <Text className={styles.sectionTitle}>
            <Text className={styles.sectionIcon}>📋</Text>
            基本信息
          </Text>
          <View className={styles.summaryRow}>
            <Text className={styles.summaryLabel}>主要诉求</Text>
            <Text className={styles.summaryValue}>{q1Label}</Text>
          </View>
          <View className={styles.summaryRow}>
            <Text className={styles.summaryLabel}>困扰时长</Text>
            <Text className={styles.summaryValue}>{q2Label}</Text>
          </View>
          <View className={styles.summaryRow}>
            <Text className={styles.summaryLabel}>改善经历</Text>
            <Text className={styles.summaryValue}>{q3Display}</Text>
          </View>
          <View className={styles.summaryRow}>
            <Text className={styles.summaryLabel}>效果期待</Text>
            <Text className={styles.summaryValue}>{q5Label}</Text>
          </View>
        </View>

        <View className={styles.card}>
          <Text className={styles.sectionTitle}>
            <Text className={styles.sectionIcon}>💬</Text>
            顾客自述
          </Text>
          <View className={styles.summaryRow}>
            <Text className={styles.summaryLabel}>困扰描述</Text>
            <Text className={styles.summaryValue}>{q4Answer || '未填写'}</Text>
          </View>
          <View className={styles.summaryRow}>
            <Text className={styles.summaryLabel}>变美目标</Text>
            <View className={styles.tagList}>
              {selectedGoals.length > 0 ? (
                selectedGoals.map((goal, index) => (
                  <Text key={index} className={styles.tag}>{goal}</Text>
                ))
              ) : (
                <Text className={styles.summaryValue} style={{ width: 'auto', textAlign: 'right' }}>未选择</Text>
              )}
            </View>
          </View>
        </View>

        <View className={styles.card}>
          <Text className={styles.sectionTitle}>
            <Text className={styles.sectionIcon}>🔍</Text>
            肤况信息
          </Text>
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
            <Text className={styles.summaryLabel}>素颜照片</Text>
            <View className={styles.summaryValue}>
              <View className={styles.photoPreview}>
                {(['front', 'sideLeft', 'sideRight'] as const).map(type => (
                  <View key={type} className={styles.photoItem}>
                    {state.photos[type] ? (
                      <Image
                        className={styles.photoImg}
                        src={state.photos[type]!}
                        mode='aspectFill'
                      />
                    ) : (
                      <Text className={styles.photoPlaceholder}>
                        {type === 'front' ? '正面' : type === 'sideLeft' ? '左侧' : '右侧'}\n未上传
                      </Text>
                    )}
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>

        <View className={styles.card}>
          <Text className={styles.sectionTitle}>
            <Text className={styles.sectionIcon}>💊</Text>
            健康信息
          </Text>
          <View className={styles.summaryRow}>
            <Text className={styles.summaryLabel}>近期用药</Text>
            <Text className={styles.summaryValue}>
              {state.medicalHistory.recentMedications.length > 0
                ? state.medicalHistory.recentMedications.join('、')
                : '无'}
            </Text>
          </View>
          <View className={styles.summaryRow}>
            <Text className={styles.summaryLabel}>近期手术</Text>
            <Text className={styles.summaryValue}>
              {state.medicalHistory.recentSurgeries.length > 0
                ? state.medicalHistory.recentSurgeries.join('、')
                : '无'}
            </Text>
          </View>
          <View className={styles.summaryRow}>
            <Text className={styles.summaryLabel}>过敏史</Text>
            <Text className={styles.summaryValue}>
              {state.medicalHistory.allergies.length > 0
                ? state.medicalHistory.allergies.join('、')
                : '无'}
            </Text>
          </View>
          <View className={styles.summaryRow}>
            <Text className={styles.summaryLabel}>慢性病</Text>
            <Text className={styles.summaryValue}>
              {state.medicalHistory.chronicDiseases.length > 0
                ? state.medicalHistory.chronicDiseases.join('、')
                : '无'}
            </Text>
          </View>
        </View>

        {feedback && (
          <View className={styles.card}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.sectionIcon}>💡</Text>
              初步建议
            </Text>
            <Text style={{ fontSize: '28rpx', fontWeight: '600', color: '#2D2D2D', marginBottom: '16rpx', display: 'block' }}>
              {feedback.title}
            </Text>
            <Text style={{ fontSize: '26rpx', color: '#666', lineHeight: '1.8' }}>
              {feedback.content}
            </Text>
          </View>
        )}

        {result.doctorJudgementItems.length > 0 && (
          <View className={styles.card}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.sectionIcon}>⚠️</Text>
              需医生面诊判断
            </Text>
            {result.doctorJudgementItems.map((item, index) => (
              <View key={index} className={styles.warningBox}>
                <Text className={styles.warningText}>• {item}</Text>
              </View>
            ))}
          </View>
        )}

        <View className={styles.notice}>
          <Text className={styles.noticeText}>
            📝 此摘要仅供内部参考，不作为最终诊断。具体治疗方案请以医生面诊结果为准。
          </Text>
        </View>
      </View>

      <View className={styles.bottomBar}>
        <Button className={styles.btnSecondary} onClick={handleBack}>
          返回修改
        </Button>
        <Button className={styles.btnPrimary} onClick={handleShare}>
          确认并发送给咨询师
        </Button>
      </View>
    </View>
  );
};

export default SummaryPage;
