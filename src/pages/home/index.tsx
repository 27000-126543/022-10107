import React, { useState } from 'react';
import { View, Text, Button, Textarea } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useConsultation } from '@/store/consultation';
import { questions } from '@/data/questions';
import { getFirstAnswerFeedback } from '@/utils/consultation';
import ProgressBar from '@/components/ProgressBar';
import OptionCard from '@/components/OptionCard';
import ResultCard from '@/components/ResultCard';
import styles from './index.module.scss';

const HomePage: React.FC = () => {
  const { state, dispatch } = useConsultation();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string | string[]>>({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const currentQuestion = questions[currentStep];
  const totalSteps = questions.length;

  const handleSingleSelect = (_optionId: string, value: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: value
    }));

    dispatch({
      type: 'SET_ANSWER',
      payload: { questionId: currentQuestion.id, answer: value }
    });

    console.log('[Home] 选择答案', { questionId: currentQuestion.id, value });

    if (currentStep === 0) {
      setShowFeedback(true);
    }
  };

  const handleMultipleSelect = (_optionId: string, value: string) => {
    const currentSelected = (selectedAnswers[currentQuestion.id] as string[]) || [];
    let newSelected: string[];

    if (currentSelected.includes(value)) {
      newSelected = currentSelected.filter(v => v !== value);
    } else {
      newSelected = [...currentSelected, value];
    }

    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: newSelected
    }));

    dispatch({
      type: 'SET_ANSWER',
      payload: { questionId: currentQuestion.id, answer: newSelected }
    });
  };

  const handleTextInput = (e: any) => {
    const value = e.detail.value;
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: value
    }));

    dispatch({
      type: 'SET_ANSWER',
      payload: { questionId: currentQuestion.id, answer: value }
    });

    if (currentQuestion.id === 'q4') {
      dispatch({ type: 'SET_CONCERNS', payload: value });
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
      setShowFeedback(false);
    } else {
      setIsCompleted(true);
      console.log('[Home] 问答完成', { answers: selectedAnswers });
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      setShowFeedback(false);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setSelectedAnswers({});
    setShowFeedback(false);
    setIsCompleted(false);
    setHasStarted(false);
    dispatch({ type: 'RESET' });
  };

  const goToSkinTest = () => {
    Taro.switchTab({ url: '/pages/skin-test/index' });
  };

  const goToSummary = () => {
    Taro.navigateTo({ url: '/pages/summary/index' });
  };

  const canGoNext = () => {
    const answer = selectedAnswers[currentQuestion?.id];
    if (currentQuestion?.type === 'multiple') {
      return Array.isArray(answer) && answer.length > 0;
    }
    return answer !== undefined && answer !== '' && answer !== null;
  };

  const feedback = getFirstAnswerFeedback(state);

  if (isCompleted) {
    return (
      <View className={styles.page}>
        <View className={styles.resultPage}>
          <View className={styles.resultHeader}>
            <View className={styles.resultIcon}>
              <Text>✅</Text>
            </View>
            <Text className={styles.resultTitle}>初诊信息已完成</Text>
            <Text className={styles.resultSubtitle}>您的信息已同步给咨询师，请稍候叫号</Text>
          </View>

          <View className={styles.resultContent}>
            {feedback && (
              <ResultCard
                icon={feedback.type === 'warning' ? '⚠️' : feedback.type === 'success' ? '✅' : 'ℹ️'}
                title={feedback.title}
                content={feedback.content}
                type={feedback.type}
              />
            )}

            <Text className={styles.sectionTitle}>温馨提示</Text>
            <ResultCard
              icon='💡'
              title='面诊准备'
              content='请在休息区稍坐等候，叫号后请到对应楼层咨询室面诊。建议素颜面诊，如有化妆可到卸妆区清洁。'
              type='info'
              tags={['提前15分钟到达', '携带相关病历', '准备问题清单']}
            />

            <Button className={styles.startBtn} onClick={goToSkinTest}>
              继续完善肤况自测 →
            </Button>

            <Button className={styles.startBtn} onClick={goToSummary}>
              查看初诊摘要 →
            </Button>

            <Button className={styles.startBtn} onClick={handleRestart}>
              重新填写
            </Button>
          </View>
        </View>
      </View>
    );
  }

  if (!hasStarted) {
    return (
      <View className={styles.page}>
        <View className={styles.header}>
          <Text className={styles.title}>医美初诊导诊</Text>
          <Text className={styles.subtitle}>5步完成预分诊，让面诊更高效</Text>
        </View>

        <View className={styles.welcomeCard}>
          <Text className={styles.welcomeTitle}>👋 欢迎来到美丽蜕变</Text>
          <Text className={styles.welcomeDesc}>
            这是一个帮助您完成初诊信息填写的智能助手。您只需要回答几个简单的问题，我们就能帮您找到最适合的改善方向。
          </Text>
          <View className={styles.welcomeTips}>
            <View className={styles.tipItem}>
              <Text className={styles.tipIcon}>🔒</Text>
              <Text className={styles.tipText}>所有信息严格保密，仅用于面诊参考</Text>
            </View>
            <View className={styles.tipItem}>
              <Text className={styles.tipIcon}>⏱️</Text>
              <Text className={styles.tipText}>预计3分钟完成，节省您的面诊时间</Text>
            </View>
            <View className={styles.tipItem}>
              <Text className={styles.tipIcon}>💬</Text>
              <Text className={styles.tipText}>不用懂专业术语，怎么想的就怎么说</Text>
            </View>
          </View>
        </View>

        <View className={styles.content}>
          <ProgressBar currentStep={0} totalSteps={totalSteps} />

          <View className={styles.questionCard}>
            <View className={styles.questionHeader}>
              <View className={styles.stepBadge}>开始前</View>
              <Text className={styles.questionTitle}>准备好了吗？</Text>
              <Text className={styles.questionDesc}>
                点击下方按钮开始回答问题。您可以随时返回修改，所有信息都会帮您保存。
              </Text>
            </View>
          </View>
        </View>

        <View className={styles.bottomBar}>
          <Button
            className={styles.btnPrimary}
            onClick={() => setHasStarted(true)}
          >
            开始填写 →
          </Button>
        </View>
      </View>
    );
  }

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.title}>医美初诊导诊</Text>
        <Text className={styles.subtitle}>请回答以下问题，帮助我们更好地了解您</Text>
      </View>

      <View className={styles.content}>
        <View className={styles.progressWrap}>
          <ProgressBar currentStep={currentStep + 1} totalSteps={totalSteps} />
        </View>

        <View className={styles.questionCard}>
          <View className={styles.questionHeader}>
            <View className={styles.stepBadge}>问题 {currentStep + 1}</View>
            <Text className={styles.questionTitle}>{currentQuestion.title}</Text>
            <Text className={styles.questionDesc}>{currentQuestion.description}</Text>
          </View>

          <View className={styles.optionsList}>
            {currentQuestion.type === 'single' && currentQuestion.options?.map(option => (
              <OptionCard
                key={option.id}
                label={option.label}
                hint={option.hint}
                selected={selectedAnswers[currentQuestion.id] === option.value}
                onClick={() => handleSingleSelect(option.id, option.value)}
              />
            ))}

            {currentQuestion.type === 'multiple' && currentQuestion.options?.map(option => (
              <OptionCard
                key={option.id}
                label={option.label}
                hint={option.hint}
                selected={Array.isArray(selectedAnswers[currentQuestion.id]) &&
                  (selectedAnswers[currentQuestion.id] as string[]).includes(option.value)}
                onClick={() => handleMultipleSelect(option.id, option.value)}
                showCheckbox
              />
            ))}

            {currentQuestion.type === 'text' && (
              <Textarea
                className={styles.textArea}
                placeholder={currentQuestion.placeholder}
                value={(selectedAnswers[currentQuestion.id] as string) || ''}
                onInput={handleTextInput}
                maxlength={500}
                autoHeight
              />
            )}
          </View>

          {showFeedback && feedback && (
            <View className={styles.feedbackWrap}>
              <ResultCard
                icon={feedback.type === 'warning' ? '⚠️' : feedback.type === 'success' ? '✅' : 'ℹ️'}
                title={feedback.title}
                content={feedback.content}
                type={feedback.type}
              />
            </View>
          )}
        </View>
      </View>

      <View className={styles.bottomBar}>
        <Button
          className={styles.btnSecondary}
          onClick={handlePrev}
          disabled={currentStep === 0}
        >
          上一步
        </Button>
        <Button
          className={styles.btnPrimary}
          onClick={handleNext}
          disabled={!canGoNext()}
        >
          {currentStep === totalSteps - 1 ? '完成' : '下一步 →'}
        </Button>
      </View>
    </View>
  );
};

export default HomePage;
