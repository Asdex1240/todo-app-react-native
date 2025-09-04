import React from 'react';
import { Pressable, PressableProps, StyleSheet, Text } from 'react-native';
import { useThemeColor } from '../hooks/useThemeColor';

interface Props extends PressableProps {
    children: string;
}

const ThemedPressable = ({children, ...rest}: Props) => {

  const backgroundColor = useThemeColor({}, 'primary');

  return (
    <Pressable
      {...rest}
      style={({ pressed }) => [
        styles.btnPrimary,
        { backgroundColor, opacity: pressed ? 0.6 : 1 }
      ]}
    >
      <Text style={{ color: 'white' }}>{children}</Text>
    </Pressable>
  )
}

export default ThemedPressable

const styles = StyleSheet.create({
    btnPrimary: {
      paddingVertical: 15,
      paddingHorizontal: 15,
      borderRadius: 5,
      alignItems: 'center',
      marginBottom: 10,
    }
})