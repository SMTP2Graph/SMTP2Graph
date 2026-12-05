import { expect } from 'chai';
import '../_config';
import { cloudAuthority, cloudGraphScope, parseCloud } from '../../src/classes/Clouds';
import { graphUserUrl } from '../../src/classes/Http';

describe('National clouds', function(){
    it('Defaults to the global cloud', function(){
        expect(parseCloud(undefined)).to.equal('global');
        expect(parseCloud('')).to.equal('global');
    });

    it('Accepts common spellings and rejects unknown clouds', function(){
        expect(parseCloud('GCCHigh')).to.equal('usgov');
        expect(parseCloud('gcc-high')).to.equal('usgov');
        expect(parseCloud('DoD')).to.equal('usgovdod');
        expect(parseCloud('GCC')).to.equal('global');
        expect(parseCloud('mars')).to.equal(undefined);
        expect(parseCloud(42)).to.equal(undefined);
    });

    it('Builds GCC High endpoints', function(){
        expect(cloudAuthority('usgov', 'contoso')).to.equal('https://login.microsoftonline.us/contoso.onmicrosoft.us');
        expect(cloudGraphScope('usgov')).to.equal('https://graph.microsoft.us/.default');
        expect(graphUserUrl('relay@contoso.us', 'sendMail', 'usgov')).to.equal('https://graph.microsoft.us/v1.0/users/relay%40contoso.us/sendMail');
    });

    it('Builds DoD endpoints', function(){
        expect(cloudAuthority('usgovdod', 'contoso')).to.equal('https://login.microsoftonline.us/contoso.onmicrosoft.us');
        expect(cloudGraphScope('usgovdod')).to.equal('https://dod-graph.microsoft.us/.default');
    });

    it('Keeps tenant IDs and full domains as given', function(){
        const id = '01234567-89ab-cdef-0123-456789abcdef';
        expect(cloudAuthority('usgov', id)).to.equal(`https://login.microsoftonline.us/${id}`);
        expect(cloudAuthority('global', 'contoso.onmicrosoft.com')).to.equal('https://login.microsoftonline.com/contoso.onmicrosoft.com');
    });

    it('Keeps the global behavior unchanged', function(){
        expect(cloudAuthority('global', 'contoso')).to.equal('https://login.microsoftonline.com/contoso.onmicrosoft.com');
        expect(cloudGraphScope('global')).to.equal('https://graph.microsoft.com/.default');
    });
});
