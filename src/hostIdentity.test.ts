import {describe,expect,it} from 'vitest';
import {hostedProfile} from './hostIdentity';

describe('hosted identity profile',()=>{
  it('does not give an unconfirmed user access',()=>{
    expect(hostedProfile({id:'test-unconfirmed',email:'unconfirmed@example.invalid'})).toBeNull();
  });
  it('maps a confirmed identity to its own profile and strictly types metadata',()=>{
    expect(hostedProfile({id:'test-confirmed',email:'demo@example.invalid',confirmedAt:'2026-12-10T00:00:00Z',userMetadata:{title:'Developer',bio:{data:1}}})).toMatchObject({id:'test-confirmed',email:'demo@example.invalid',name:'demo',title:'Developer',bio:''});
  });
});
