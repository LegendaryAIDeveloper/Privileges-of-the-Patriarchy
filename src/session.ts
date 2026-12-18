export const perks = [
  {
    id: 'lecture',
    title: 'Мэнсплейнинг',
    detail: 'Объяснить эксперту его же тему',
    reply: 'Автор книги наконец-то понял, о чём она.',
  },
  {
    id: 'pay',
    title: 'Бонус к зарплате',
    detail: '+30% за уверенный кивок',
    reply: 'Бухгалтерия начислила тебе ещё одну зарплату. В монетках.',
  },
  {
    id: 'sofa',
    title: 'Диванный эксперт',
    detail: 'Разбираться во всём лёжа',
    reply: 'Ты сел на диван. У тебя три научные степени и свой подкаст.',
  },
  {
    id: 'dish',
    title: 'Невидимая посуда',
    detail: 'Не замечать тарелки в раковине',
    reply: 'Раковина пуста. По крайней мере, с твоей стороны.',
  },
  {
    id: 'tv',
    title: 'Власть над пультом',
    detail: 'Переключать, даже когда спишь',
    reply: '«Я не сплю, я смотрю!» теперь срабатывает автоматически.',
  },
] as const;

export type Perk = (typeof perks)[number]['id'];
export type Screen = 'gate' | 'panel' | 'warning' | 'appeal';
export type Session = {
  screen: Screen;
  enabled: Perk[];
  message: string;
};

export const initial: Session = { screen: 'gate', enabled: [], message: '' };
export type Action =
  | { type: 'confirm' | 'decline' | 'appeal' | 'reset' | 'all' }
  | { type: 'toggle'; id: Perk };

const complete = 'Патриархат на максимуме! Совет отцов одобрительно крякнул.';

export function transition(state: Session, action: Action): Session {
  if (action.type === 'reset') return initial;
  switch (state.screen) {
    case 'gate':
      if (action.type === 'decline') return { ...initial, screen: 'warning' };
      if (action.type === 'confirm') {
        return { screen: 'panel', enabled: [], message: 'Доступ открыт! Выбирай привилегии. Ответственность в комплект не входит.' };
      }
      return state;
    case 'warning':
      return action.type === 'appeal' ? { ...initial, screen: 'appeal' } : state;
    case 'appeal':
      return state;
    case 'panel': {
      if (action.type === 'all') {
        return state.enabled.length === perks.length
          ? { screen: 'panel', enabled: [], message: 'Все привилегии отключены. Посуду снова видно.' }
          : { screen: 'panel', enabled: perks.map(p => p.id), message: complete };
      }
      if (action.type !== 'toggle') return state;
      const perk = perks.find(p => p.id === action.id);
      if (!perk) return state;
      if (state.enabled.includes(perk.id)) {
        return {
          screen: 'panel',
          enabled: state.enabled.filter(id => id !== perk.id),
          message: 'Привилегия «' + perk.title + '» отключена. Одной суперсилой меньше.',
        };
      }
      const enabled = [...state.enabled, perk.id];
      return { screen: 'panel', enabled, message: enabled.length === perks.length ? complete : perk.reply };
    }
  }
}
