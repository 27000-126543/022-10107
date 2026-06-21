import React, { useState } from 'react';
import { View, Text, Button, ScrollView } from '@tarojs/components';
import { projectCategories, tabooList, generalPrecautions } from '@/data/projects';
import { useConsultation } from '@/store/consultation';
import { analyzeConsultation } from '@/utils/consultation';
import classnames from 'classnames';
import styles from './index.module.scss';

const ProjectsPage: React.FC = () => {
  const { state } = useConsultation();
  const [activeTab, setActiveTab] = useState('all');

  const result = analyzeConsultation(state);

  const displayCategories = activeTab === 'all'
    ? projectCategories
    : projectCategories.filter(cat => result.suggestedCategories.some(s => s.id === cat.id));

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.title}>项目理解</Text>
        <Text className={styles.subtitle}>
          用通俗易懂的语言，帮您了解可能涉及的医美项目，避免被专业术语吓到
        </Text>
      </View>

      <View className={styles.content}>
        <ScrollView scrollX className={styles.tabs}>
          <Button
            className={classnames(styles.tabBtn, activeTab === 'all' && styles.tabActive)}
            onClick={() => setActiveTab('all')}
          >
            全部项目
          </Button>
          <Button
            className={classnames(styles.tabBtn, activeTab === 'suggested' && styles.tabActive)}
            onClick={() => setActiveTab('suggested')}
          >
            为您推荐
          </Button>
        </ScrollView>

        {result.suggestedCategories.length > 0 && activeTab === 'suggested' && (
          <View className={styles.infoBox}>
            <Text className={styles.infoTitle}>💡 系统为您推荐</Text>
            <Text className={styles.infoText}>
              根据您填写的信息，以下项目类别可能适合您。但请注意，最终方案需要医生面诊后才能确定。
            </Text>
            {result.doctorJudgementItems.length > 0 && (
              <View style={{ marginTop: '16rpx' }}>
                <Text style={{ fontSize: '26rpx', fontWeight: '600', color: '#E89AB0', display: 'block', marginBottom: '8rpx' }}>
                  ⚠️ 以下内容需要医生面诊判断：
                </Text>
                {result.doctorJudgementItems.slice(0, 3).map((item, i) => (
                  <Text key={i} style={{ fontSize: '24rpx', color: '#666', display: 'block', lineHeight: '1.6' }}>
                    • {item}
                  </Text>
                ))}
              </View>
            )}
          </View>
        )}

        {result.suggestedCategories.length === 0 && activeTab === 'suggested' && (
          <View className={styles.infoBox}>
            <Text className={styles.infoTitle}>📋 暂无推荐</Text>
            <Text className={styles.infoText}>
              请先在"首页问答"中回答问题，或在"肤况自测"中选择变美目标，系统将根据您的诉求为您推荐合适的项目类别。
            </Text>
          </View>
        )}

        {displayCategories.map((category, index) => (
          <View key={category.id} className={styles.section}>
            <View className={styles.sectionHeader}>
              <View className={styles.sectionIcon}>
                <Text>{['💆', '💉', '✨', '💪'][index % 4]}</Text>
              </View>
              <View className={styles.sectionTitleWrap}>
                <Text className={styles.sectionTitle}>{category.name}</Text>
                <Text className={styles.sectionSimple}>{category.simpleName}</Text>
              </View>
            </View>

            <Text className={styles.sectionDesc}>{category.description}</Text>

            <Text className={styles.subTitle}>
              <Text className={styles.subIcon}>🎯</Text>
              适用于
            </Text>
            <View className={styles.concernTags}>
              {category.relatedConcerns.map((concern, i) => (
                <Text key={i} className={styles.concernTag}>{concern}</Text>
              ))}
            </View>

            <Text className={styles.subTitle}>
              <Text className={styles.subIcon}>⚠️</Text>
              必须由医生面诊判断
            </Text>
            <View className={styles.list}>
              {category.doctorJudgementRequired.map((item, i) => (
                <View key={i} className={styles.listItem}>
                  <View className={classnames(styles.itemBullet, styles.warningBullet)} />
                  <Text className={styles.itemText}>{item}</Text>
                </View>
              ))}
            </View>

            <Text className={styles.subTitle}>
              <Text className={styles.subIcon}>📋</Text>
              注意事项
            </Text>
            <View className={styles.list}>
              {category.precautions.map((item, i) => (
                <View key={i} className={styles.listItem}>
                  <View className={styles.itemBullet} />
                  <Text className={styles.itemText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}

        <Text className={styles.precautionsTitle}>通用禁忌提醒</Text>
        <View className={styles.tabooList}>
          {tabooList.map((item, i) => (
            <View key={i} className={styles.tabooItem}>
              <Text className={styles.tabooIcon}>🚫</Text>
              <Text className={styles.tabooText}>{item}</Text>
            </View>
          ))}
        </View>

        <Text className={styles.precautionsTitle}>面诊小贴士</Text>
        <View className={styles.tabooList}>
          {generalPrecautions.map((item, i) => (
            <View key={i} className={styles.tabooItem}>
              <Text className={styles.tabooIcon}>💡</Text>
              <Text className={styles.tabooText}>{item}</Text>
            </View>
          ))}
        </View>

        <View className={styles.warningBox} style={{ marginTop: '32rpx' }}>
          <Text className={styles.warningTitle}>⚠️ 重要提醒</Text>
          <Text className={styles.warningText}>
            本页面内容仅供参考，不能替代专业医生的诊断。任何医美项目都存在一定风险，具体方案请务必咨询专业医生。请选择正规医疗机构和有资质的医师进行操作。
          </Text>
        </View>
      </View>
    </View>
  );
};

export default ProjectsPage;
