import React, { useState } from 'react';
import { View, Text, Button, ScrollView } from '@tarojs/components';
import classnames from 'classnames';
import { FloorInfo } from '@/types';
import styles from './index.module.scss';

interface FloorMapProps {
  floors: FloorInfo[];
  defaultFloor?: number;
}

const FloorMap: React.FC<FloorMapProps> = ({ floors, defaultFloor = 1 }) => {
  const [activeFloor, setActiveFloor] = useState(defaultFloor);
  const currentFloor = floors.find(f => f.floor === activeFloor) || floors[0];

  return (
    <View className={styles.container}>
      <ScrollView scrollX className={styles.floorTabs}>
        {floors.map((floor) => (
          <Button
            key={floor.floor}
            className={classnames(styles.floorTab, activeFloor === floor.floor && styles.activeTab)}
            onClick={() => setActiveFloor(floor.floor)}
          >
            {floor.floor}F {floor.name}
          </Button>
        ))}
      </ScrollView>

      {currentFloor && (
        <View className={styles.floorCard}>
          <View className={styles.floorHeader}>
            <View className={styles.floorNumber}>
              <Text>{currentFloor.floor}F</Text>
            </View>
            <View className={styles.floorInfo}>
              <Text className={styles.floorName}>{currentFloor.name}</Text>
              <Text className={styles.floorDesc}>{currentFloor.description}</Text>
            </View>
          </View>

          <View className={styles.section}>
            <Text className={styles.sectionTitle}>科室分布</Text>
            <View className={styles.deptList}>
              {currentFloor.departments.map((dept, index) => (
                <Text key={index} className={styles.deptTag}>{dept}</Text>
              ))}
            </View>
          </View>

          <View className={styles.section}>
            <Text className={styles.sectionTitle}>路线指引</Text>
            <View className={styles.routeBox}>
              <Text className={styles.routeText}>{currentFloor.routeDescription}</Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default FloorMap;
