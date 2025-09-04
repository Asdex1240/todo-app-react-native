import { useThemeColor } from '@/presentation/theme/hooks/useThemeColor'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const Header = () => {
  
  const headerColor = useThemeColor({}, 'primary')

  return (
    <View style={[styles.header, {backgroundColor: headerColor}]} >
      <Text style={ styles.text } >Tasks</Text>
    </View>
  )
}

export default Header;

const styles = StyleSheet.create({
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    padding: 10,
    borderBottomEndRadius: 20,
    borderBottomStartRadius: 20,
    textAlign: 'center',
  },
  text: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  }
})