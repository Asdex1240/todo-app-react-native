import { useTasks } from '@/core/context/TaskContext'
import ThemedPressable from '@/presentation/theme/components/ThemedPressable'
import ThemedTextInput from '@/presentation/theme/components/ThemedTextInput'
import { router } from 'expo-router'
import React, { useState } from 'react'
import { View } from 'react-native'


const AddTaskModal = () => {

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const { addTask } = useTasks();

  const newTask = {
    id: Date.now().toString(),
    title,
    description,
  };

  const onSaveTask = () => {
    if (!title.trim() || !description.trim()) return;
  
    const newTask = {
      id: Date.now().toString(),
      title,
      isDone: false,
      description,
    };

    addTask(newTask);

    setTitle('');
    setDescription('');

    router.back();

  };



  return (
    <View style={{marginHorizontal: 10, marginTop: 20}}>
      <ThemedTextInput 
        label='Titulo'
        bottomLabel='Es obligatorio ingresar un titulo' 
        placeholder='Escribe un titulo'
        value={title}
        onChangeText={setTitle}
      />
      
      <ThemedTextInput 
        multiline 
        numberOfLines={5}
        label='Descripción'
        bottomLabel='Es obligatorio ingresar una descripción'
        placeholder='Escribe una descripción'
        value={description}
        onChangeText={setDescription}
      />
      
      <ThemedPressable onPress={onSaveTask} >Añadir Tarea</ThemedPressable>
    </View>
  )
}

export default AddTaskModal