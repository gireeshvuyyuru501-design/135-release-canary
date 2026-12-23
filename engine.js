// Release Canary — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==3 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  if(!a||b>a||c>a)throw Error('Invalid cohort');
  let p=(b+c)/(2*a);
  return [100*b/a,100*c/a,p>0&&p<1?(c-b)/Math.sqrt(2*a*p*(1-p)):0]
}
if(typeof module!=='undefined')module.exports=score
