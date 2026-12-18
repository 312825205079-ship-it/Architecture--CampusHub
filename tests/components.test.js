import test from 'node:test';
import assert from 'node:assert/strict';
import {nextIndex} from '../public/navigation.js';
test('navigation stays within the screen range',()=>{assert.equal(nextIndex(0,-1,3),0);assert.equal(nextIndex(1,1,3),2);assert.equal(nextIndex(2,1,3),2)});
