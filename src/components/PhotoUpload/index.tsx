import React from 'react';
import { View, Text, Image, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';

interface PhotoItem {
  type: 'front' | 'sideLeft' | 'sideRight';
  label: string;
  url: string | null;
}

interface PhotoUploadProps {
  photos: {
    front: string | null;
    sideLeft: string | null;
    sideRight: string | null;
  };
  onUpload: (type: 'front' | 'sideLeft' | 'sideRight', url: string) => void;
  onRemove: (type: 'front' | 'sideLeft' | 'sideRight') => void;
}

const PhotoUpload: React.FC<PhotoUploadProps> = ({ photos, onUpload, onRemove }) => {
  const photoList: PhotoItem[] = [
    { type: 'front', label: '正面照', url: photos.front },
    { type: 'sideLeft', label: '左侧面', url: photos.sideLeft },
    { type: 'sideRight', label: '右侧面', url: photos.sideRight }
  ];

  const handleUpload = async (type: 'front' | 'sideLeft' | 'sideRight') => {
    try {
      const res = await Taro.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera']
      });
      if (res.tempFilePaths.length > 0) {
        onUpload(type, res.tempFilePaths[0]);
        console.log('[PhotoUpload] 照片上传成功', { type, url: res.tempFilePaths[0] });
      }
    } catch (error) {
      console.error('[PhotoUpload] 照片上传失败', error);
      Taro.showToast({ title: '上传失败', icon: 'none' });
    }
  };

  const handleRemove = (type: 'front' | 'sideLeft' | 'sideRight') => {
    onRemove(type);
  };

  return (
    <View className={styles.container}>
      <Text className={styles.label}>上传素颜照片</Text>
      <Text className={styles.hint}>
        请上传无妆、无滤镜的清晰照片，包括正面和左右侧面。照片仅用于医生面诊参考，严格保密。
      </Text>
      <View className={styles.photoList}>
        {photoList.map((photo) => (
          <View key={photo.type} className={styles.photoItem}>
            {photo.url ? (
              <>
                <Image
                  className={styles.photoPreview}
                  src={photo.url}
                  mode='aspectFill'
                  onClick={() => handleUpload(photo.type)}
                />
                <Button className={styles.removeBtn} onClick={() => handleRemove(photo.type)}>
                  ×
                </Button>
              </>
            ) : (
              <View className={styles.photoBox} onClick={() => handleUpload(photo.type)}>
                <Text className={styles.plusIcon}>+</Text>
                <Text className={styles.uploadText}>点击上传</Text>
              </View>
            )}
            <Text className={styles.photoLabel}>{photo.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default PhotoUpload;
