import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const orbitNodes = [
    { label: 'Matematica', detail: 'Ofereco - nivel 5', style: 'offer', position: styles.nodeOne },
    { label: 'Fisica', detail: 'Preciso - nivel 2', style: 'need', position: styles.nodeTwo },
    { label: 'Redacao', detail: 'Ofereco - nivel 4', style: 'offer', position: styles.nodeThree },
    { label: 'Quimica', detail: 'Preciso - nivel 3', style: 'need', position: styles.nodeFour },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.logo}>Orbita</Text>
        <Text style={styles.headerText}>Mentoria entre alunos</Text>
      </View>

      <Text style={styles.title}>Seu mapa de materias e matches.</Text>
      <Text style={styles.subtitle}>
        Veja onde voce pode orientar colegas e onde precisa entrar em uma nova orbita de apoio.
      </Text>

      <View style={styles.orbitMap} accessibilityLabel="Mapa de orbita com materias do aluno">
        <View style={[styles.ring, styles.outerRing]} />
        <View style={[styles.ring, styles.innerRing]} />
        <View style={styles.core}>
          <Text style={styles.coreSmall}>Aluno</Text>
          <Text style={styles.coreText}>Mapa</Text>
        </View>
        {orbitNodes.map((node) => (
          <View
            key={node.label}
            style={[
              styles.orbitNode,
              node.style === 'offer' ? styles.offerNode : styles.needNode,
              node.position,
            ]}
          >
            <Text style={styles.nodeTitle}>{node.label}</Text>
            <Text style={styles.nodeDetail}>{node.detail}</Text>
          </View>
        ))}
      </View>

      <View style={styles.panel}>
        <Text style={styles.kicker}>Proxima sessao</Text>
        <Text style={styles.panelTitle}>Fisica com Ana</Text>
        <Text style={styles.panelText}>Check-in simples quando a mentoria comecar.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0B132B',
    flexGrow: 1,
    padding: 20,
    paddingTop: 56,
  },
  header: {
    alignItems: 'center',
    borderColor: 'rgba(248,249,250,0.16)',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 52,
    paddingHorizontal: 16,
  },
  logo: {
    color: '#F2A541',
    fontSize: 22,
    fontWeight: '800',
  },
  headerText: {
    color: '#F8F9FA',
    fontSize: 14,
  },
  title: {
    color: '#F8F9FA',
    fontSize: 40,
    fontWeight: '900',
    lineHeight: 44,
    marginTop: 32,
  },
  subtitle: {
    color: 'rgba(248,249,250,0.78)',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 14,
  },
  orbitMap: {
    aspectRatio: 1,
    backgroundColor: 'rgba(248,249,250,0.06)',
    borderColor: 'rgba(248,249,250,0.16)',
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 28,
    position: 'relative',
  },
  ring: {
    borderColor: 'rgba(248,249,250,0.22)',
    borderRadius: 999,
    borderWidth: 1,
    position: 'absolute',
  },
  outerRing: {
    bottom: '16%',
    left: '16%',
    right: '16%',
    top: '16%',
  },
  innerRing: {
    bottom: '31%',
    left: '31%',
    right: '31%',
    top: '31%',
  },
  core: {
    alignItems: 'center',
    backgroundColor: '#0B132B',
    borderColor: '#F2A541',
    borderRadius: 8,
    borderWidth: 1,
    left: '37%',
    padding: 12,
    position: 'absolute',
    top: '39%',
  },
  coreSmall: {
    color: 'rgba(248,249,250,0.68)',
    fontSize: 12,
  },
  coreText: {
    color: '#F8F9FA',
    fontSize: 16,
    fontWeight: '800',
  },
  orbitNode: {
    borderRadius: 8,
    minHeight: 58,
    padding: 9,
    position: 'absolute',
    width: 124,
  },
  offerNode: {
    backgroundColor: '#F2A541',
  },
  needNode: {
    backgroundColor: '#FF6B6B',
  },
  nodeOne: {
    left: 12,
    top: 48,
  },
  nodeTwo: {
    right: 10,
    top: 92,
  },
  nodeThree: {
    bottom: 34,
    left: 34,
  },
  nodeFour: {
    bottom: 78,
    right: 18,
  },
  nodeTitle: {
    color: '#0B132B',
    fontSize: 14,
    fontWeight: '900',
  },
  nodeDetail: {
    color: '#0B132B',
    fontSize: 11,
    marginTop: 3,
  },
  panel: {
    backgroundColor: 'rgba(248,249,250,0.07)',
    borderColor: 'rgba(248,249,250,0.14)',
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 20,
    padding: 18,
  },
  kicker: {
    color: '#F2A541',
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  panelTitle: {
    color: '#F8F9FA',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 8,
  },
  panelText: {
    color: 'rgba(248,249,250,0.76)',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 6,
  },
});
