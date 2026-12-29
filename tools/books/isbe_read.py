import struct,zlib,json,sys
P=sys.argv[1]; r=lambda e:open(P+e,'rb').read(); idx,dat,zdx,zdt=r('.idx'),r('.dat'),r('.zdx'),r('.zdt'); C={}; E=[]
for i in range(len(idx)//8):
    o,n=struct.unpack('<II',idx[i*8:i*8+8]); k,rest=dat[o:o+n].split(b'\n',1); k=k.decode('utf8').strip('\r\\ ')
    if len(rest)<8: print('short',k,rest); continue
    b,e=struct.unpack('<II',rest[:8])
    if b not in C: a,z=struct.unpack('<II',zdx[b*8:b*8+8]); C[b]=zlib.decompress(zdt[a:a+z])
    s,l=struct.unpack('<II',C[b][4+e*8:12+e*8]); E.append([k,C[b][s:s+l].rstrip(b'\0').decode('utf8')])
json.dump(E,open(sys.argv[2],'w')); print(len(E))
