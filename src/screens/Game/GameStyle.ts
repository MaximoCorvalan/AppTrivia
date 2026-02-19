import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  conteinerView: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 20,
  },
  topInfoRow: {
    marginTop: 240,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  infoBadge: {
    minWidth: 92,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 16,
    alignItems: 'center',
    backgroundColor: 'rgba(10, 20, 45, 0.62)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  infoValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#ffffff',
    lineHeight: 24,
  },
  infoLabel: {
    marginTop: 2,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
    color: '#d9e4ff',
  },
  levelBadge: {
    minWidth: 100,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 16,
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderWidth: 1,
    borderColor: 'rgba(24, 51, 99, 0.2)',
  },
  levelLabel: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 1.1,
    color: '#3a4f7a',
  },
  levelValue: {
    marginTop: 2,
    fontSize: 22,
    fontWeight: '800',
    color: '#12213f',
    lineHeight: 24,
  },
  conteinerQuestion: {
    width: '100%',
    minHeight: 170,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 248, 255, 0.92)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 18,
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  label: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222',
    textAlign: 'center',
  },
  conteinerAnswers: {
    width: '100%',
    gap: 12,
    borderRadius: 20,
    backgroundColor: 'rgba(5, 16, 38, 0.22)',
    padding: 12,
  },
  AnswersStyle: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    padding: 15,
    borderRadius: 12,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '600',
    color: '#101828',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 4,
  },
  AnswerStyleC:
  {
    backgroundColor:'#33d612',
    color:'black'
  },
    AnswerStyleI:
  {
    backgroundColor:'#da0909',
    color:'white'
  },  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    borderRadius: 18,
    padding: 20,
    backgroundColor: '#ffffff',
    gap: 12,
    alignItems: 'center',
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#334155',
    textAlign: 'center',
  },
  modalButton: {
    marginTop: 4,
    width: '100%',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#2563eb',
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },

  
  
});

export { styles };
