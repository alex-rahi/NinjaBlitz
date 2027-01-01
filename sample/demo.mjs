import { AdBoundary } from './ad-boundary.mjs';

let hasVerifiedEntitlement = false;
const boundary = new AdBoundary({
  entitlement: async () => hasVerifiedEntitlement,
  presenter: async () => true
});
console.log('Active run:', await boundary.onBreak({ id: 'run-1', phase: 'playing' }));
console.log('Game over:', await boundary.onBreak({ id: 'run-1', phase: 'game-over' }));
console.log('Repeated event:', await boundary.onBreak({ id: 'run-1', phase: 'game-over' }));
hasVerifiedEntitlement = true;
console.log('Ad-free player:', await boundary.onBreak({ id: 'run-2', phase: 'game-over' }));
