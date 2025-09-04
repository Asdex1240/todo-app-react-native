import { ThemedText } from '@/presentation/theme/components/ThemedText';
import { useThemeColor } from '@/presentation/theme/hooks/useThemeColor';
import Checkbox from 'expo-checkbox';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';


interface Props {
  title: string;
  description: string;
  isDone: boolean;
  onPress?: () => void;
}

const TaskItem = ({title, description, isDone, onPress}: Props) => {

  const contentBackground = useThemeColor({}, 'contentBackground');
  const primaryColor = useThemeColor({}, 'primary');
  
  return (
    <Pressable
      style={({ pressed }) => [
      styles.item,
      { 
        backgroundColor: contentBackground, 
        transform: [{ scale: pressed ? 1.05 : 1 }],
      }
      ]}
      onPress={onPress}
    >
      <View>
        <ThemedText style={styles.title}>{title}</ThemedText>
        <ThemedText>{description}</ThemedText>
      </View>
      
      <Checkbox 
        style={[styles.checkbox]}
        value={isDone} 
        color={isDone ? primaryColor : undefined} 
      />
    </Pressable>
  )
}

export default TaskItem;

const styles = StyleSheet.create({
  item: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
  checkbox: {
    margin: 8,
  },
})