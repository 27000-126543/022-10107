import React from 'react';
import { View, Text, Button, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useConsultation } from '@/store/consultation';
import classnames from 'classnames';
import styles from './index.module.scss';

const PhotoUploadPage: React.FC = () => {
  const { state, dispatch } = useConsultation();

  const handleUpload = async (type: 'front' | 'sideLeft' | 'sideRight') => {
    try {
      const res = await Taro.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera']
      });
      if (res.tempFilePaths.length > 0) {
        dispatch({ type: 'SET_PHOTO', payload: { type, url: res.tempFilePaths[0] } });
        console.log('[PhotoUpload] 照片上传成功', { type, url: res.tempFilePaths[0] });
        Taro.showToast({ title: '上传成功', icon: 'success' });
      }
    } catch (error) {
      console.error('[PhotoUpload] 照片上传失败', error);
      Taro.showToast({ title: '上传失败', icon: 'none' });
    }
  };

  const handleRemove = (type: 'front' | 'sideLeft' | 'sideRight') => {
    dispatch({ type: 'SET_PHOTO', payload: { type, url: null } });
    Taro.showToast({ title: '已删除', icon: 'none' });
  };

  const handleSubmit = () => {
    const photoCount = Object.values(state.photos).filter(Boolean).length;
    if (photoCount === 0) {
      Taro.showToast({ title: '请至少上传一张照片', icon: 'none' });
      return;
    }
    Taro.showToast({ title: '保存成功', icon: 'success' });
    setTimeout(() => {
      Taro.navigateBack();
    }, 1000);
  };

  const photoList = [
    {
      type: 'front' as const,
      name: '正面照',
      desc: '请正对镜头，保持面部表情自然，头发不要遮挡面部。',
      example: '😊'
    },
    {
      type: 'sideLeft' as const,
      name: '左侧面照',
      desc: '请向左侧转头90度，保持耳朵和轮廓清晰可见。',
      example: '👈'
    },
    {
      type: 'sideRight' as const,
      name: '右侧面照',
      desc: '请向右侧转头90度，保持耳朵和轮廓清晰可见。',
      example: '👉'
    }
  ];

  const photoCount = Object.values(state.photos).filter(Boolean).length;

  return (
    <View className={styles.page}>
      <View className={styles.content}>
        <View className={styles.tipCard}>
          <Text className={styles.tipTitle}>📸 拍照须知</Text>
          <Text className={styles.tipText}>
            为了让医生更准确地评估您的情况，请上传清晰的素颜照片。
          </Text>
          <View className={styles.tipList}>
            <View className={styles.tipListItem}>
              <View className={styles.tipBullet} />
              <Text className={styles.tipListItemText}>请素颜拍摄，不要化妆、不要使用滤镜</Text>
            </View>
            <View className={styles.tipListItem}>
              <View className={styles.tipBullet} />
              <Text className={styles.tipListItemText}>请在自然光下拍摄，避免强光或阴影</Text>
            </View>
            <View className={styles.tipListItem}>
              <View className={styles.tipBullet} />
              <Text className={styles.tipListItemText}>请将头发向后梳理，露出完整的面部轮廓</Text>
            </View>
            <View className={styles.tipListItem}>
              <View className={styles.tipBullet} />
              <Text className={styles.tipListItemText}>照片仅供医生面诊参考，我们会严格保密</Text>
            </View>
          </View>
        </View>

        <View className={styles.photoSection}>
          <Text className={styles.sectionTitle}>上传照片 ({photoCount}/3)</Text>

          <View className={styles.photoGrid}>
            {photoList.map(photo => (
              <View key={photo.type} className={styles.photoItem}>
                <View className={styles.photoBox} onClick={() => handleUpload(photo.type)}>
                  {state.photos[photo.type] ? (
                    <Image
                      className={styles.photoPreview}
                      src={state.photos[photo.type]!}
                      mode='aspectFill'
                    />
                  ) : (
                    <>
                      <Text className={styles.plusIcon}>+</Text>
                      <Text className={styles.uploadText}>点击上传</Text>
                    </>
                  )}
                </View>

                <View className={styles.photoInfo}>
                  <Text className={styles.photoName}>{photo.name}</Text>
                  <Text className={styles.photoDesc}>{photo.desc}</Text>
                  <View className={styles.photoActions}>
                    <Button
                      className={styles.actionBtn}
                      onClick={() => handleUpload(photo.type)}
                    >
                      {state.photos[photo.type] ? '重新上传' : '上传照片'}
                    </Button>
                    {state.photos[photo.type] && (
                      <Button
                        className={classnames(styles.actionBtn, styles.primaryAction)}
                        onClick={() => handleRemove(photo.type)}
                      >
                        删除
                      </Button>
                    )}
                  </View>
                </View>
              </View>
            ))}
          </View>

          <View className={styles.exampleCard}>
            <Text className={styles.exampleTitle}>📷 参考示例</Text>
            <View className={styles.examplePhotos}>
              <View className={styles.exampleItem}>
                <Text className={styles.exampleIcon}>😊</Text>
                <Text className={styles.exampleText}>正面</Text>
              </View>
              <View className={styles.exampleItem}>
                <Text className={styles.exampleIcon}>👈</Text>
                <Text className={styles.exampleText}>左侧</Text>
              </View>
              <View className={styles.exampleItem}>
                <Text className={styles.exampleIcon}>👉</Text>
                <Text className={styles.exampleText}>右侧</Text>
              </View>
            </View>
          </View>
        </View>

        <Button className={styles.submitBtn} onClick={handleSubmit}>
          保存并返回
        </Button>
      </View>
    </View>
  );
};

export default PhotoUploadPage;
