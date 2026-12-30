import VoteGameResults from '~/Components/vote-results';
import { subscribeAction } from '~/utils/subscribe.server';

export const action = subscribeAction;

export default function Result() {
  return <VoteGameResults name='' emoji='' />;
}
