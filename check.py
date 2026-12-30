"""magic.js와 따로 짠 검산용 계산. 이름과 자모 수를 줄마다 적는다."""
def jamo(s):
    n=0
    for c in s: n+=2+((ord(c)-0xAC00)%28>0)
    return n
D=['','일','이','삼','사','오','육','칠','팔','구'];U=['','십','백','천'];B=['','만','억','조','경']
def sino(n,one=False):
    if n==0:return '영'
    out='';g=0
    while n:
        n,q=divmod(n,10000);s=''
        for i in range(3,-1,-1):
            d=q//10**i%10
            if d: s+=(D[d] if d>1 or i==0 else '')+U[i]
        if q==1 and g==1: s=''
        if q: out=s+B[g]+out
        g+=1
    return out
N1=['','하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉'];N10=['','열','스물','서른','마흔','쉰','예순','일흔','여든','아흔']
nat=lambda n:N10[n//10]+N1[n%10]
if __name__=='__main__':
    for n in [*range(0,99900),*range(10**8-40,10**8+59)]: print('s',n,sino(n),jamo(sino(n)))
    for n in range(1,100): print('n',n,nat(n),jamo(nat(n)))
