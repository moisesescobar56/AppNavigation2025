import { Layout, Input, ButtonRounded } from '../components';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen(){
    const navigation = useNavigation();
    return (
        <Layout title="Inicio" >
            <ButtonRounded title="Ir a Contacto"
                onPress={ () => navigation.navigate('Contact')  } />
            <ButtonRounded title="Ir a Acerca de"
                onPress={ () => navigation.navigate('About')  } />                
        </Layout>
    );
}