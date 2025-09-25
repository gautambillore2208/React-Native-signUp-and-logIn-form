import { View, Text } from 'react-native'
import React from 'react'
import Button from '@/components/Button'
import { useRouter } from 'expo-router'

const index = () => {

    const router = useRouter()
 
    const handlePress = ()=>{
         router.navigate("/Login")
    }


  return (
    <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>
     <Button title={"Continue"} onPress={handlePress}/>
  </View>
  )
}

export default index