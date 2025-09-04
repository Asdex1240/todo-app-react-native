import { useTasks } from '@/core/context/TaskContext'
import Header from '@/presentation/tasks/components/Header'
import TaskItem from '@/presentation/tasks/components/TaskItem'
import ThemedPressable from '@/presentation/theme/components/ThemedPressable'
import { ThemedText } from '@/presentation/theme/components/ThemedText'
import { router } from 'expo-router'
import React from 'react'
import { ScrollView, View } from 'react-native'

const TaskScreen = () => {

  const { tasks, removeTask } = useTasks();

  return (
    <>
      <Header/>

      <View style={{ flex: 1, marginHorizontal: 10 }} >
        <ThemedPressable onPress={() => router.push('/add-task')}>
          Agregar Tarea
        </ThemedPressable>
        {
          tasks.length === 0 && (
            <View style={{ marginTop: 20, alignItems: 'center' }} >
              <ThemedText>No hay tareas, agrega una</ThemedText>
            </View>
          )
        }
        <ScrollView>
          {
            tasks.map( task => (
              <TaskItem onPress={() => removeTask(task.id)} key={task.id} title={task.title} description={task.description} isDone={task.isDone}  />
            ))
          }
        </ScrollView>
      </View>
    </>
  )
}

export default TaskScreen;
