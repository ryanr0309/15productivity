import {Tabs} from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {StyleSheet} from 'react-native'
import { FontAwesome } from '@expo/vector-icons';

function TabBarIcon(props: {
    name: React.ComponentProps<typeof FontAwesome>['name'];
    color: string;
}){
    return <FontAwesome size={24} {...props} style={{color: '#1BC464'}}/>
}

const TabsLayout = () => {
    return(
        <SafeAreaView edges={['top']} style={styles.safeArea}>
            <Tabs screenOptions={{
                tabBarActiveTintColor: "#1BC464",
                tabBarInactiveTintColor: 'gray',
                tabBarLabelStyle: {fontSize: 16},
                tabBarStyle: {
                    borderTopLeftRadius: 20,
                    borderTopRightRadius: 20,
                    paddingTop: 10,
                },
                headerShown: false,
            }}>
                <Tabs.Screen name="index" options={{
                    title: 'Home',
                    tabBarIcon(props){
                        return <TabBarIcon {...props} name='home'/>
                    }
                    }}/>
                    <Tabs.Screen name="daily" options={{
                    title: 'Daily',
                    tabBarIcon(props){
                        return <TabBarIcon {...props} name='lightbulb-o'/>
                    }
                    }}/>
                    <Tabs.Screen name="weekly" options={{
                    title: 'Weekly',
                    tabBarIcon(props){
                        return <TabBarIcon {...props} name='line-chart'/>
                    }
                    }}/>
                    <Tabs.Screen name="orders" options={{
                    title: 'AI Coach',
                    tabBarIcon(props){
                        return <TabBarIcon {...props} name='comment'/>
                    }
                    }}/>
                    <Tabs.Screen name="settings" options={{
                    title: 'Settings',
                    tabBarIcon(props){
                        return <TabBarIcon {...props} name='gear'/>
                    }
                    }}/>
            </Tabs>
        </SafeAreaView>
    )
}

export default TabsLayout 

const styles = StyleSheet.create({
    safeArea:{
        flex:1,
    }
})