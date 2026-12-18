'use strict';
/* Snowball Showdown - Merry Christmas from your GCLS IT Unit */
const FONT_B64 = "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";
const SPRITES = [{"name": "Mark A.", "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAcCAYAAACK7SRjAAACnElEQVR4Xq1WTWgTQRR+GxsN3TatiltsSYxIUzX2VKtQLx5EpUj16s1DEL0Koig9iVIP1qMgOXoTRETFg4dCKfiDCKY/sRVtE6p2Q0uan9pY6co3YcbZzWx+aj8Y9u2b97438+bNj2aE+miheye1xRcJWHjmpbaBNSZ3ve6nzydeMvnorTF6O3isZFOD/YjPIg3klbCez1iqfk9Tq1bJD+QNMFjJmko7n2erdcAoKPumTLJW138rAzT6DebDyIH2PREbyVJqxpUYQNApU7d2BDptAb7PTQgeD5f8rR2iVSPmQADYwreQW2b+MsTIs5l55fSfx24r9WeiN4UevnpzSxmHGLkK5y4PUuzDKmsc/B991aBMC8BHfOlkFw0PDQtSyNDJNnWnZfxLkqI9QfqzOEeTj28wMuggQxft8bF/oK60oALOXnkkZn334hC9/7hMv3ItTOaAjbNalAsqr/SP1KTN6NrD6+K/V5IBVMnuwEHmg6+yFDE13rDyGNG+gTuua4Y+2PAqqataUL9gVgXgOm7jBlHnclpm4yOWbrQLn/D5+zZ/uQ8BQt3HNVVayjYRjLnzWrFA3m06+fTtZYPjfbDFYJAi50asuIn+F2WbCPgUu8BaNch2GzpbakVd1bIZUKaFA4vpBmefKi3smsNNJF8WvH7DRt6VHJg2m9hXPgKwQ3ETiWvOCRgjgLf3akVyevGg4tmiPHIxRSey6W+sOcHTUXO1YOWLmX+XNkhT714x3sCR0+TftVfE2NDZshloSIyPUTDYaeN6M/qUwqEIpUfvSfpGJhcTTyid4OqSTkYyOUP7D5UeT1r8a5Y6jGabQTgUsQz/ik1nZktEKv307ITteTFv5mhL/ynSlvLKBxULILNzAje9Ez8P99FfnwJSustPiOMAAAAASUVORK5CYII="}, {"name": "Mikel", "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAcCAYAAACK7SRjAAAC0ElEQVR4Xr1WX0iTURQ/G2WWbmnFrMnmGGnl2EtIhSuIVi9Lag/RQ0gK9ZJPET2E4pMvPvQShFD0F8K3wERGUQ0hjBLpwTEpi6EMl0rp2lZTg33xu1/3+u3b3efWQz+43POde87v3nvuOWcz2VyttDC8merO/CZg36sAfToZYvLhvjF63+tj8oJ3J9VFvqtyCfajlQqZQG6EXCapyNbN1TUmIz+Qb4LBr9Si1K7SXKEMXaiSrgUHk8pKbk26wTarjfkwcsDe4MkjWYp/LkoMYNPgICk7HI15GyRmo4LHzCVrTb0YGxFzYAPYwvdn+gfz10KcPJWck17/4KU+qf7D/V6hh2+VZXsBhyCXoTOUJQpdl64BjwJbDZNBGhaAnzj6+gllszlBAhk6rU3ZYYlMx+jWUSKPv53unhJnICIz02ENNkCxsGi9BJABp6/cZt+TT2/S2ARR4GGEDcjQAbDRZ4v0QbUv/TU+JWziLwao46KberxepvO1ENNxIEv2OJqZD2ZtKrIKRRHp8xxAmj1uUy+3t9lNX6ZiYu4YyUlPDXIUESpUGhZOjBkkAIj5zHXYPC8OOohU1IZlJjKq7D6hXr12l436iSj2rI19u8+O0IHzRMvf1JYxH+5SXN7jJllYCooIp+HEq+k4Lf89Ta3vAaUSbwUp1rZYHATbmXAXawP6QiwaFhmsduMOqkdBEQHjPStsbASt3T/1llIh6y1lhaVcSMPCgQcrBv1aSWHBqzv911j+NtkyRckBp7+azbwF6LNF2nJhjJTsvnrOkLyz+7lhb5G2XFxRj4+xBBt68HCUFBYAL7+aXP/RBmn/vUm2duMy0X63XezBs+S/Z0tBzN+9GaIjx4LsZAN3hjVRqGBy+OUEhYVW1XHA1+lsFN+mpYza2OYW01RvszC5yeVRDjWs5TmOz6pEMv30TLTg/8t8S+s6uR7YQKvjBMX0eoD8D1uFWOC4ImrvAAAAAElFTkSuQmCC"}, {"name": "Bryson", "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAcCAYAAACK7SRjAAAC6ElEQVR4XqVWS0hUYRQ+M5RJ+cJqRM2SMrXGkaKHMUYUBUFCFkgLM7CCsK2RSVIGUehAj2W4CwyiFj0WbmohRdFsTNSpHLUs09JwcHQKxHLiO8P5vXPnn2tDH/zcc8/jO/8995z7X5sj301Fzw9R/4EOAsquviLvpXKWx10rKat3MiI/XUpZh+doPjQVxr09JcNm5d+ZHCYbyK0gZIIzZcxNbV6bSqADyJfA8Gt6QuuQbE8KC5kO8eKWpznYncmBnHXOqPjAyIAlMZK2eZPCmXkbuTyCsc8+JdtFSsvIVWsxYmOJ4IvYnzNBjjdC7Xx6alT76A2N55Te03JD64PYFanpMRxq5zoIsZDKPa7GpPGgLQtgDL7bvVBWoyw+CZelb3CESgryOJHvfj1foRNZ7oGEyoIOOHL+IX38GmlRz9nblL77NJXXXmEZgA0+5m7RvlDjm/428o591q9xMElVUzU1uVysgwwdbAC6JDtvM8fgamxFnlAMg7nPAbTZ4KN69QQCEBccvandNcgxRGpCdQAx9CBBAiOgk+RWZYk7RL6BLsLyf3pL81tOKG7I0MF2vPme5RApcrxxrOHeTia+3v6ehgb99KxrkuZ+h2m2pIaau7exjAWbuzSLEyAmoSFC4J0nQ7S3NFPt2pn9h5N29gRYB9vFmk3asgIxZQGW9bXTQXsH1VVuYDJB+uocJnvdM6784CtdY/62xJTFDJBJguCPMTZDh6cyIqGyAN7+oCJDgsr9JYpva/GquOUQaMsiqK7YoWR5Aqm30RavLNohkh4vdIQsd+efSGG7sdcXHSI4I8Gt1jpL8oqT7ZbfFu0Q4XthRu+HL7zMkBPon08ivPnZqYVDG6SNrS+Yt+XCHnIVr1U5pEsS7pb/RdQx9+bl4yi+Inctr6pTl5UesuiNMMcCtkAo8pMjGJ2YoX07d4WbGo5F6a95HvC9Tu8f9tkQl+tIVTHft7tjyQWF+c6orCCALZ7eDJD/BQ0smjMN8w7YAAAAAElFTkSuQmCC"}, {"name": "Savannah", "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAcCAYAAACK7SRjAAACXElEQVR4XsVWTU8TURS90/gxRUtHTKYoaezGNtJ0YSIS0bDRuHCBbmTtjrjxDxgWhh9hiP9AN8rChWJCNEZx46LBhJYFpsEAhmaElo6S8My943vMvHc7jmXhSSa9cz/Ouz1z572x3MIYjM68h8Xpq4DYqJyGXHUrsOeOQm5ij+zS/C1YvvGS7CT5C7YAC8njsN/yBBdPnXSsuDokP4IJu9ubbJ6dOiaKTpON1TwQ/v4vdoG+fpdqiBxx9lxZkTQbdeo2THzx8hWKf/70gX4xVvMGKG8gf14t8u3rkuJR5P3OEDlXqwtst5I0DLl4rVEXxx3XOpMf5sm3vbWuEr6ZexaJXZ+4a+SeyGQNDtU5B0k6evM2LL56QSlhm1skjJS8QVmkNDq2xKByhe0w2js/jHrVeZwsK69niae6vKJsHZwsqvM4zEzeB/vCNRi5c4/spDCmpdmoG7XTTx/Dw0qF/GhzQFn+aVry41PQeBtIopNirOgcLNOTLEiig/Nx6CqLlRuGUi4oGZl8EKktleT0DILY+EKxxLIgMaLT2YV0ug+y2VNGYzJGud56b7IcBoleoiTo+SVKgp6m5TBgZZl/8ogufJjdgDGZJ6dF35uMvQU3/vz4VHBYuK3YxuW8y8NC35/YLReT8TT6vpf5iyoicgrpMGTBv4ZPXgfONV465JQknhZ88j+9g0MbSX0//Yc3eLEk5JT8v2n5+O45I0UbOp02AIQ/XQT5An8ArhZhNVvmN0+xUBa2HdXX9wMpOH9tdUl9Wqxt7sCQm4H1S2M8OY1hoRxZVRJ08+tA8t+SSBxAxNi5eQAAAABJRU5ErkJggg=="}, {"name": "Mark K.", "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAcCAYAAACK7SRjAAAC6klEQVR4Xq1VTWgTQRR+CSqNtmloIbWGaqw1iiGCIGktxiJ4KLVoTvYiCDUHvUgQqVLEg3jqoVc9hEIRBA8KipQeFNuK2NaDhyZak5C2CelPICFN42+hK+8tM53dnQ1G/GDYt2/efG/mmzczFqe7E9Z8jdA0lwfE2sud0HRhk+wjr3vgS8cThX50sNY6LLL4r+fGKHKiRgELkpthq1xUZj88lXb7T/XxBDJw8u+lnKG/xrqLE6cWFqH1oNsQgwl+bv2mFYjYbXcS+Q7m3HfAqwkoZBL8XyTWJ9KPW16K8XFWZtkdLt4KmYSpHGIilAxjcey3jXUaL4LPvFTMmmrP0JDfnlWhcXulOHZPXb2Bg5PLEJ95yN0dbWfInk5Oqb7kFHjar1eckFQWEYH2y3D19gSRYkMbfSKqlmV5Zoxmu5lPQ+zZPeKKJpfIRh/2RWfUmq5KloaWw5ZgeFRJvlJJh0IP+ESRbiByl/6D4VGKNdOGay7u9ErmsyaekcmAVdLccozG4Fdairg01nDncUZtvfdNNwz7MIZViaxa+IbqgfWLPlkC5mMxZjA9RKnUNNhcp+Ft31nIPH7Hx6ONPuzHVtUhwuAXHgfMdXeDrb4HSp/UiggsnIBHxRGyrzn6YbCrC/bbbNDsvwmLs8MKSqQ/iKayyOAbHzeVQAZDteCF5R2+odbvlefg+6gSFgO3AOASJUDbMxKBQ5sJQMHaeoFXTcVqEWFvOk7yYHO4/NTF7HgopImtqlpkQOJqYKgWET/W0yQDSZGd1djnJyc1sbIrl545fInES5/Vr8dZrjjReK6W+sUrADU3vEQiMBgT3AlfrEjeP/im4t0iPUS4RD3mU6vU9GBy/PVLhDv/q7j9aCPpUER9hQZCAEdb9/Ic/3S3/A/Qhs5H30NHIKjhQ809zhL3xXN2svW++GLMIo7FDU2nE7B6shMshbIC2dwGuJx1nMjj9mqIETJy5scE+pVychkwgehnBGZ+Gfkf0QWMvzaYMCoAAAAASUVORK5CYII="}, {"name": "Jerry", "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAcCAYAAACK7SRjAAAC70lEQVR4XrWWTUwTQRTH35LKhwIt1Swi4SNBigGxpn4RTEwxXjTGhISLBy9GDtyM8aYe/ODiwZh44GD1QIgnNY0aLxppNChCSPiOtBooiMCqhVIQFOOa/2x2O7udAsX4SyadffPef95O38ysJJfW0syTTZR/aoVAxcsTNHLsOesfut5B768cZv2Z6q2UP/Bd66/DP5CpkgTx/wHEbRD+Ma8I9TPT0tXVJl7+80sSjW/OlZmZiYMdJVUmv8hESHWV2OjZ7Qs0/W2Ozt24z8Z9l8/S9m0OOnn+FgXDpDqLyk0TfAkPGTqGeK6j0DCODQSYsA7EMIkV+ATDIbW02itNTQxTQVGlSTxND5ifmzSajkhQNIbYLTl29ssTT0/Aw0+ZhrWhbJn1edtaGJljWfTGc7qmgK5eusZE0dCHjQdxi7GoaWmBkbn1lRz2HPK33qGGskZyV+SxPkB/5eso+VvvMh+i2Y0ti85eJUpHm5rY46uWlrVWw0BYLYuxqNTVr6gH9+SRr32EemU79T56oAXJdmYDXf2zlOGQJSyLqFqEy4J//uectrECgdemTL3eIyabXiWiajH+UBHITAei/GT8WDKE1YLd6XSmUV3dAfr4OZqQLWwYgw98k1VLwibC7kQQ6O5+S273PvK1PTWSgzBsGAPwRUzKm4gHoqmSUC2RiRB13rvIdDxnmqmvr4dlygMb0P1c9TfZJrKeLUk3kVXseFMbNTfuJI+nRvgCKVcLD4RTJaFaeNLTM4xHZMxnzY8B0dnCrjncRPxlgfJCgEteWDXZoJKtVQx3YeCywE1kXHNW4IwJfrvqV18J5YVJ2IpwE+EVrSxEplizoi/Huo9c/mwBEFWGBzXdSqJsZ/w83/DZ8q/YPgx2UHFxuUmn842fXKVVNNXzmLPjYiCKjb6j2Khu1mw84+Mh2rVb+5CSIgvxT5NJJUaFcg6E1aysmCloaUkTEtnbuzolxPFM7681i/NgAv45ODbEvk+S2a1A/C+Yx2nXHRt5EgAAAABJRU5ErkJggg=="}, {"name": "Brian", "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAcCAYAAACK7SRjAAADGklEQVR4XpWWX0hTcRTHz8SZ6f6ha1EiCuLSiaRRFlbQQxQlRD1oaC9CD0nPPhRWRBEV9ORD5EPgk8++2EP0YFRgBmks17oz0tbcGrmu27Q08Mb3jPvzt+3e2T7wY+eee37f373nnvP7zeKp76R9L87S55PPCBy++4be3jzK9o/WatrtX6bNtKqxg4hKbC7LdvFgslwjC8QLAWGv66cIUVS3WKTQPIiXImAtGTeMKy8pyxIG+kKKStqfzQ3DBSocHo5lcbC3riVrgUQ4lCcsg0UU1a1V1TZmLbC0OCfCSnTL4aoRYzthHSyAWMxdTa3wfBnx5Ek1YprCidFHWfe6+gezrjG30u7M0xDiRrTX2Nh9Y+h21m3dPxNJF/qmxmkB+tM+HBml8flyIQIbPjmm6LR8nP9G/tgajQ1fowZbgvyxjH6DLePDPcQAs7SIDyqDCrgwOMau7r4BOmZ108tglAds+ABicqtFhpsIdd60/5TwR8MBWlfjmq86IXwQBa//bjVUYLmKdrg8lj21Pp6D3+CH51znoon0V9PBl6+0Oy2BcEgsIIsCCOtPXVRaAOpXF8kFwnKMGaIU5QZY8E9qQ/dv0dORJ9R7qZfnXj20k38fv/tNp4mowubk63vX72j1rScselrkDs1rIjzxmZ5z9H5mlqxWKwVDX1mka0KhBq+X7S+KQrs8bnK4qsjb1kTK7CRvA7mNaFgtZsxMT5neMyJvbwEH2tt4pFMrwk6qCbp8ZYCvYfuam4QN/ntvQUqAze4UNlKAb9DecYTtwKcgfY/G2Y5R3HBvKSotEC6GvGpJhEM03OdjjePTU/zqAPmW7e6LPdTfvEFEPmo8/4DTgiaSq0V0qHxY6DXu9RTe9ZR4ZteUtwCI53WoDIJ5gepM6ZkSXyq4txieRHjFXFLJFR656FXy39WCvWVd3Tq0IRqNrApduyPTnUA/gYxOoqKqpVjyxKdejQsN19oCj9rSX8IHW/fnIs8FlkRa/JkSeOtbtI46lNkW04tlfGHkVxbm+O9FJJ6iGo+d42IHO43FARaQxXUBM38uEP8HADSRFkRYokcAAAAASUVORK5CYII="}, {"name": "Shawn", "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAcCAYAAACK7SRjAAAC60lEQVR4XrVWTWgTQRR+SWwJtUklkhRt0zRIajEGEbSGSosHUUnaWhH0KvUHvAnWg/hzqKIe2pOHgKj4c/MUq5EgIsUgVPFSYsU2tGma1mqCoU2qaKWuvLfMZHczG6w/Hyzv5c2bb95++2YmBkdjK+y49BJeXdgJiE++tVAb/yz7gxVQ2/WD/I3PAjC2+wn5v5M/ZJbAgOT/A0i+Com/5jO6/GZjpSQa/PZzyaA3qcrqoCEiR6x3eUtyc+mElIxcFHK4g32SzekpWeBDapTnG5lnXVPHny+FBRWxyWKnRwlcFBfHXJzLrBK88vz8LI+vttTA9/miVMuFrLB6BObiXGaF5CJ49vcK40VYy44LZVFqnYw9AJOpSII+xhBMmhXJgnibSJF1tx0im3jYT7EDvdd5jOWsSBbsgs5Td6VkpJ+Irx69DNUth8HfAtBz7T6cvXVeXjjYR7l62vAPiq/GMJd+p8pHsnM+H8UYMQN2yTrnJpqDVtmKtENxE/1BnwurRnLcRLhD+QfVAj8qe3UtUA4Ey9EDr7x5yx6eMxUfksKDd+h3emaGbIdriezjVCVZZ3092e6uI9Do22VgsrwfecorL5EFq3kR6aGJyVQW3K7izhy4OQGnj20oGWsP3uYSKWXhH1SJ6HAV/cxkzDA2J/sI72YfRIdlXzsmQkm35NIJOO63Ue6jpB0aGlzCidPTKeh0L9PYFQDeNcpuEZ4tDDXGN2AzyZtJiwUjnjdbeXjFZ0tsRC2LEihLu/ilOISyMHQEg8Kqi5jkLttMZWXB7YwXAc5qciyWJR/PVNM4OwKUxzZC2C2YjC1Zsf1M+cojobJni+5NpEU+m6RHi7++iZA0/TpKvM6WfWC1u0u6RNQtumfLv4BK8+FYGPxt3Zw3PHCQ+55mufLn94pXnycS4uPauQhDfDIPdQ6LqtCmRq908kRAFQvdkP9tieLjU6OqC2M2UwBTYC8YcovC/zy0gJKdEejFtfi4rRV+AcN5bQjSVHOSAAAAAElFTkSuQmCC"}, {"name": "Mary", "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAcCAYAAACK7SRjAAACpElEQVR4Xr2W30tUQRTHz0obYrpK4lqtSxuYVrZg0A9Rix6WiIjIh+hJ8LX3kpalHipJrKd68D+IfGoplBQfIgkqAh9qDXMh62bphsv+KvqFN84Zz+zs3PGyifSBy849c8535n7vzNz1+EOdsBSuh8bXy4AsPfRC45nf1G6dPAVvO+7ZdKNRUV3nMeXPRsYo80mlDR4UN7FSyJDo+QObjP0j038ozoPooDhVfs+lSvoqKzbbKLr/yDF48+KpoxDjACI+Mp2xf6z8oqdgqnx+MTAHduxskxejCgtBAcc5ZqotEffVBeSlwgK6oDoI1n7LZ+lXhTxHW3B0JG3NkSU6A1cvloRi127Le/R/a3A3WfP5Q4JsQc+lLQwm8ctC3EQRVVhHirMt6sxZOD4jVgbCbe7Dp8Qaky1SPJdZoEufOZK4f1l4nPwo2wzPfEtNLdWrOGzhmV+JNcm8oQtDUNvdC119MWozmMMzd3iiLkW2JRQ+Tp5fH/gk8/uH+yEWDtOFbQZzMBdr/nm1YGHygbBEp7lnUO7eda8WFDEJ656bJiAXtLoB0tYctN86De2rFTdejZfU3pw8WxSPxKn2izUD24P7aJ0zxk3ExYvzy7AtVG+0Re2LRuLlbaKNxLGJ1otptUjP1Q1wLr+HxrgLz1zH4rwoAJS1iTYSV1vWepmI3leWLXi2NPcM0nZu8RdcHySaqqZ+Pm71s8X4gcRkPGO8hy65uzQ6LIVNOGzhr4pO7ut7unTYjrJsQfDN/8wUP9ooar18TH3BwyfB17BLjsGr5L+vFun586k4dBwtnhlIIHlH/AKABV5q780+AsiKiSdWY6ZaxJMuiHN+IZWHgL+G2i2hNvtEq/jXxUzMCnFT/N18wnEqLh7sLIrr4ABqjAXWiuug+F8Z7VCQBWQpDQAAAABJRU5ErkJggg=="}, {"name": "Ahmad", "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAcCAYAAACK7SRjAAAC4UlEQVR4XrVWW0hUURTdIyaD5VQqDiqD82EKikZkGvohhRoFRj9+hBQRaPRVFPmhSERoMPYfQR+R9CERiNJLRRSxB9oU+KCcInXwNeg4jY6YPSbWHu7x3jvnDjNJCw53z36ss2ffvc+5pjR7KS117SLr6Z8E5Pados8Vz1kuuT1M75rLWF4qSCHr2EpIjsJ/wBwkE8j/B0AeD+INv8eQ3xyXEJQZN/9smYyCEi1pbGJyICMrP8zX63YFG45bpByOfn8w2XYgbIP5mQnhH6dIln2ZYgXWvmuIbXmHeKmBTbE5fBGrPNUQmft9c0K/O2kv/fBtl8o9+UGaPQBfxCpPKbkMD1w5Uv02RiPapWVR1/ruhSwKeLZJIEMHKKWJqSzAgi9A1sJ6anMSXb9iVmWYS23OcrIWEi0sXGZ9TGVBF7Q7XcHGhkH6NdpNy4/WqWVsjImaCgqoOq+b4ouqqfXZb/Y1qo1htygYWDXTx/RUJsVKPX+WdQoidQtPKIbIqM8bG2qZp6+3lyoqK8Wz1fFYmjX6HEMkxl9GjpeqZKcfJEe/X2SuL4ua3LBbngwOk9m8SbVtXXSj4w0NpV/kBRk62OCDJKLuFjgjCGi930GNl6qIqIeu1dew7urDr/S0uYptAHxrysv4KFAPIiAyj4QzxSlsfj3wUsjRQIw//hrgdbs0ce2v3tO5E4eF7t6dJta5p79o/NA16bY8zcElPVv0AFlnzwy11GXTyEzoUtFDdrZEVRYAxLFCWpaRWyeZ58jNF4JPn7HNni38gKjKgrfu6A/1eM74wYjJTnn2sF3pdX23iMzVgDNfBPtLIlfCM7Gzs0VBYG2Flx47volA6ptfDPFm4PYJ9T0Q6SaKulv+BUw+O6sdHAWr34Z4bS1PCh1kRQ+8HeoM2/fTeOj4MHnXtZ8lc541OlZ8NJiY4NUEbWwl82+Zfmp6woS4zLQkEbNYVBpOriDHnq/ZFQSwGen1APlf3bKSoZVpy7kAAAAASUVORK5CYII="}, {"name": "Doug", "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAcCAYAAACK7SRjAAACzUlEQVR4Xq1WX0iTURQ/GxbSdErp1GRuPmxFuodgTbCHCCL6/xgEQfgQREjQQyMsn4wRe6qngiAJeoieJCkjIoKQahQEzUhHOF3aNmtsc0pZbfG7897db7vfN61+cNn5zve7v3O+c8+9uyabs5e2PT1Ek/seEdAzNE6vB3czO+HZQs0vPxVgLzxrNrUc+8n8RvyW998Y53ltgUwQ10M+ly74WrPsdShu1dDMdY0m3Ymr4jUwlrNJJa/WvFH4eRCOUJwK3/MrygCbrDZGY+LAVkeXJkAqFhFZq4Bgobi1sNnu0gSYn5kQdDO3rI3tYlQT5kAAcDF3aTHD5ssQmWfTc8oMZdwfvikej/edETbmWuobKjSEuArRfFOpxneuMNt36vKqr4mc5q+GCSnLAvAs347epkxmhYliwIZP5qy7LOHINCHb36l5mhwJMjH4ul2dzId3eAb0yiIyl4EOOHLuhnAF+i6SxXuYek70M5sDnPJuUS6ovNJfYh80pIHhq3TJ42E+2DLQJW32HWwOfuVWZDsUm6i8zwG0WXSsWJJyOA/6lVlDHJsI219ZFi6MX4iohGWOHnQ3UeTdPcJw7NxLewbGxHzY8PH3Rpuooiwg+/eX2v908C55jw4y8aVMnCwNrfRmdIhu+U+KgMEnv0SJ1lQWDlkEwoDsM0JFWf4W/3y2GEF1tuh2y+fUctWPqMZRluXs+QAFhq5VFQcHXLbYiiNXuYnQMZjgtuUMA0wl69h7+QiQu0V55IKMABt2XTDO/qHx2aLcRPjEcmQXptkoBy/HmrsFK/8jXfrThmgs9Jjp2n0HyNrcKWLwLllXt/wP1HwMj1NHh0uj9erFCLmdXWQJX2d+CxHFqHjNaEs8IEpweunqwTE7G6Ht3cVLlSmVY42hgdvZVfA5VjS+0ExRSOWfik6I68VccpHabfUU9/aqxQEEkNW5gJ6/HBD/A0q9ZGy0LHuIAAAAAElFTkSuQmCC"}];

const W = 320, H = 180;
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
cv.width = W; cv.height = H;
ctx.imageSmoothingEnabled = false;

function fit() {
  const s0 = Math.min(innerWidth / W, innerHeight / H);
  const s = s0 >= 2 ? Math.floor(s0) : s0;
  cv.style.width = (W * s) + 'px';
  cv.style.height = (H * s) + 'px';
}
addEventListener('resize', fit); fit();

const C = {
  bg: '#0f1830', red: '#d62839', green: '#3ddc84', yellow: '#ffd23f', blue: '#4da3ff', lred: '#ff4d4d',
  white: '#ffffff', snow: '#eef4ff', snow2: '#d3def2', snow3: '#b9c6de', outline: '#14142a', dark: '#0c1224',
  rackA: '#26314f', rackB: '#34416a', rackC: '#1b2440', harbor: '#0d84c7', harborD: '#0a6aa1',
  gray1: '#5b6478', gray2: '#525b6e', gray3: '#3f4659', gar1: '#1f6b3a', gar2: '#2e8b4a'
};
const LIGHTS = [C.lred, C.green, C.blue, C.yellow];

const rand = (a, b) => a + Math.random() * (b - a);
const lerp = (a, b, t) => a + (b - a) * t;
const pick = arr => arr[(Math.random() * arr.length) | 0];
function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; }
function R(g, x, y, w, h, col) { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), w, h); }
function disc(g, cx, cy, r, col) {
  g.fillStyle = col;
  const rr = r * r + r * 0.8;
  for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (dx * dx + dy * dy <= rr) g.fillRect(cx + dx, cy + dy, 1, 1);
}

/* ---------- tiny 3x5 pixel font ---------- */
const F3 = {
  'A':['.#.','#.#','###','#.#','#.#'],'B':['##.','#.#','##.','#.#','##.'],'C':['.##','#..','#..','#..','.##'],
  'D':['##.','#.#','#.#','#.#','##.'],'E':['###','#..','##.','#..','###'],'F':['###','#..','##.','#..','#..'],
  'G':['.##','#..','#.#','#.#','.##'],'H':['#.#','#.#','###','#.#','#.#'],'I':['###','.#.','.#.','.#.','###'],
  'J':['..#','..#','..#','#.#','.#.'],'K':['#.#','#.#','##.','#.#','#.#'],'L':['#..','#..','#..','#..','###'],
  'M':['#...#','##.##','#.#.#','#...#','#...#'],'N':['#..#','##.#','#.##','#..#','#..#'],'O':['.#.','#.#','#.#','#.#','.#.'],
  'P':['##.','#.#','##.','#..','#..'],'Q':['.#.','#.#','#.#','##.','.##'],'R':['##.','#.#','##.','#.#','#.#'],
  'S':['.##','#..','.#.','..#','##.'],'T':['###','.#.','.#.','.#.','.#.'],'U':['#.#','#.#','#.#','#.#','###'],
  'V':['#.#','#.#','#.#','#.#','.#.'],'W':['#...#','#...#','#.#.#','##.##','#...#'],'X':['#.#','#.#','.#.','#.#','#.#'],
  'Y':['#.#','#.#','.#.','.#.','.#.'],'Z':['###','..#','.#.','#..','###'],
  '0':['###','#.#','#.#','#.#','###'],'1':['.#.','##.','.#.','.#.','###'],'2':['##.','..#','.#.','#..','###'],
  '3':['##.','..#','.#.','..#','##.'],'4':['#.#','#.#','###','..#','..#'],'5':['###','#..','##.','..#','##.'],
  '6':['.##','#..','###','#.#','###'],'7':['###','..#','.#.','.#.','.#.'],'8':['###','#.#','###','#.#','###'],
  '9':['###','#.#','###','..#','##.'],' ':['..','..','..','..','..'],'.':['.','.','.','.','#'],',':['.','.','.','#','#'],
  '!':['#','#','#','.','#'],'?':['##.','..#','.#.','...','.#.'],':':['.','#','.','#','.'],"'":['#','#','.','.','.'],
  '-':['...','...','###','...','...'],'+':['...','.#.','###','.#.','...'],'/':['..#','..#','.#.','#..','#..'],
  '%':['#.#','..#','.#.','#..','#.#'],'(':['.#','#.','#.','#.','.#'],')':['#.','.#','.#','.#','#.'],
  '*':['...','#.#','.#.','#.#','...'],'=':['...','###','...','###','...']
};
const smallCache = new Map();
function smallImg(str, col) {
  const key = str + '|' + col;
  let c = smallCache.get(key); if (c) return c;
  str = str.toUpperCase();
  const glyphs = [...str].map(ch => F3[ch] || F3[' ']);
  const w = Math.max(1, glyphs.reduce((s, gl) => s + gl[0].length + 1, 0) - 1);
  const [cc, g] = mk(w, 5); g.fillStyle = col;
  let x = 0;
  for (const gl of glyphs) { for (let y = 0; y < 5; y++) for (let i = 0; i < gl[y].length; i++) if (gl[y][i] === '#') g.fillRect(x + i, y, 1, 1); x += gl[0].length + 1; }
  smallCache.set(key, cc); return cc;
}
function small(g, str, x, y, col, align = 'left', scale = 1) {
  const c = smallImg(str, col); const w = c.width * scale;
  const dx = align === 'center' ? x - Math.floor(w / 2) : align === 'right' ? x - w : x;
  g.drawImage(c, Math.round(dx), Math.round(y), w, c.height * scale);
  return w;
}

/* ---------- Press Start 2P (embedded, SIL OFL) for headings ---------- */
const bigCache = new Map();
function bigImg(str, col, size) {
  const key = str + '|' + col + '|' + size;
  let c = bigCache.get(key); if (c) return c;
  const [, m] = mk(1, 1); m.font = size + 'px PS2P';
  const w = Math.max(1, Math.ceil(m.measureText(str).width));
  const [cc, g] = mk(w + 1, size + 1);
  g.font = size + 'px PS2P'; g.textBaseline = 'top'; g.fillStyle = col; g.fillText(str, 0, 0);
  const id = g.getImageData(0, 0, cc.width, cc.height), d = id.data;
  for (let i = 3; i < d.length; i += 4) d[i] = d[i] >= 110 ? 255 : 0;
  g.putImageData(id, 0, 0);
  bigCache.set(key, cc); return cc;
}
function big(g, str, x, y, col, size = 8, align = 'left', outline = null) {
  const c = bigImg(str, col, size);
  const dx = Math.round(align === 'center' ? x - c.width / 2 : align === 'right' ? x - c.width : x);
  if (outline) {
    const o = bigImg(str, outline, size);
    for (const [ox, oy] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1],[0,2],[1,2],[-1,2]]) g.drawImage(o, dx + ox, y + oy);
  }
  g.drawImage(c, dx, y);
  return c.width;
}

/* ---------- team ---------- */
const TEAM = SPRITES.map(s => ({ name: s.name.toUpperCase(), img: null, hits: 0 }));
const SW = 23, SH = 28;

const BUG_ART = [
  '..o.......o..',
  '...o.....o...',
  '...ooooooo...',
  '..ogwrgrwgo..',
  '.ogggggggggo.',
  'o.ogggdgggo.o',
  '.oogdgggdgoo.',
  '..ogggdgggo..',
  'o.ogdgggdgo.o',
  '.oogggdgggoo.',
  '...ooooooo...',
  '..o.......o..'
];
let BUG_IMG, BLOWER_IMG, SANTA_IMG;
const SANTA_ART = [
"...........ooooo.......",
"..........orrrrro.ooo..",
".........orrrrrrrowwwo.",
"........orrrrrrrrowwwo.",
".......orrrrrrrrrroooo.",
"......owwwwwwwwwwwo....",
"......owwwwwwwwwwwo....",
"......osssssssssso.....",
"......osseessseeso.....",
"......ossssssnsssso....",
"......opswwwwwwwpso....",
".....owwwwwmmwwwwwo....",
".....owwwwwwwwwwwwo....",
"....oowwwwwwwwwwwwoo...",
"...orrrwwwwwwwwwwrrro..",
"..orrrrrwwwwwwwwrrrrro.",
"..orrrrrrwwwwwwrrrrrro.",
"..orrorrrrwwwwrrrrorro.",
"..orrorrrrrwwrrrrrorro.",
"..okkokkkkkyyykkkkokko.",
"..okkorrrrrwrrrrrrokko.",
"...oo.orrrrwrrrrro.oo..",
"......orrrrwrrrrro.....",
"......owwwwwwwwwwo.....",
"......orrrro.orrrro....",
"......okkkko.okkkko....",
".....okkkkko.okkkkko...",
".....oooooo...oooooo...",
];
function buildSanta() {
  const [c, g] = mk(SW, SH);
  const col = { o: C.outline, r: C.red, w: C.snow, s: '#f1c6a4', p: '#ff8c96', e: C.outline, n: '#e69682', k: '#1e1e28', y: C.yellow, m: '#9e1c2b' };
  SANTA_ART.forEach((row, y) => [...row].forEach((ch, x) => { if (col[ch]) R(g, x, y, 1, 1, col[ch]); }));
  SANTA_IMG = c;
}
const BLW = 22, BLH = 18;
function buildBlower() {
  const [c, g] = mk(BLW, BLH);
  const O = C.outline;
  // snow spraying out of the chute
  R(g, 1, 1, 3, 2, C.snow2); R(g, 3, 0, 6, 3, '#ffffff'); R(g, 0, 3, 2, 1, C.snow2); R(g, 5, 3, 3, 1, '#ffffff');
  // chute + deflector
  R(g, 6, 2, 6, 2, O); R(g, 7, 2, 4, 1, '#9aa7c2');
  R(g, 8, 3, 4, 6, O); R(g, 9, 4, 2, 5, '#9aa7c2'); R(g, 9, 4, 1, 5, '#c5cfe2');
  // handle
  R(g, 17, 1, 5, 2, O); R(g, 18, 1, 3, 1, '#3c4f86');
  R(g, 17, 2, 2, 8, O); R(g, 18, 3, 1, 6, '#5b6478');
  // body
  R(g, 2, 8, 16, 7, O); R(g, 3, 9, 14, 5, C.red); R(g, 3, 9, 14, 1, '#ff6b6b'); R(g, 3, 13, 14, 1, '#9e1c2b');
  R(g, 11, 10, 4, 2, C.yellow); R(g, 12, 10, 2, 1, '#fff3b0');
  // auger housing
  R(g, 0, 11, 5, 5, O); R(g, 1, 12, 3, 3, '#9aa7c2'); R(g, 1, 13, 3, 1, '#5b6478');
  // wheels
  disc(g, 7, 15, 2, O); R(g, 7, 15, 1, 1, '#5b6478');
  disc(g, 15, 15, 2, O); R(g, 15, 15, 1, 1, '#5b6478');
  BLOWER_IMG = c;
}
function buildBug() {
  const [c, g] = mk(13, 12);
  const col = { o: C.outline, g: C.green, d: '#1f9e5a', r: C.lred, w: '#fff' };
  BUG_ART.forEach((row, y) => [...row].forEach((ch, x) => { if (col[ch]) R(g, x, y, 1, 1, col[ch]); }));
  BUG_IMG = c;
}

/* ---------- layout ---------- */
const RACK_TOP = 54, RACK_H = 42, RACK_W = 28;
const SPOTS = [
  { cx: 52, top: RACK_TOP, kind: 'rack' }, { cx: 124, top: RACK_TOP, kind: 'rack' },
  { cx: 196, top: RACK_TOP, kind: 'rack' }, { cx: 268, top: RACK_TOP, kind: 'rack' },
  { cx: 70, top: 120, kind: 'cube' }, { cx: 160, top: 124, kind: 'desk' }, { cx: 250, top: 120, kind: 'cube' }
];
const ORIGIN = { x: 160, y: 166 };

/* ---------- static scenery ---------- */
let LB, LR, LF, LS;
function windowArt(g, x, y, w, h, moon) {
  R(g, x - 2, y - 2, w + 4, h + 4, C.dark);
  R(g, x, y, w, h, '#1c2a5a');
  R(g, x, y + h - 8, w, 8, '#22336b');
  for (let i = 0; i < 9; i++) R(g, x + 2 + ((i * 11) % (w - 4)), y + 2 + ((i * 7) % (h - 12)), 1, 1, i % 3 ? '#8fa6d9' : '#ffffff');
  if (moon) { disc(g, x + w - 8, y + 7, 3, '#f3f3f4'); disc(g, x + w - 7, y + 6, 2, '#1c2a5a'); }
  // snowy hill outside
  for (let i = 0; i < w; i++) { const hh = 3 + Math.round(2 * Math.sin(i / 5)); R(g, x + i, y + h - hh, 1, hh, C.snow2); }
  R(g, x + (w >> 1) - 1, y, 2, h, C.dark); R(g, x, y + (h >> 1) - 1, w, 2, C.dark);
  // sill with snow
  R(g, x - 3, y + h + 2, w + 6, 2, C.snow3); R(g, x - 3, y + h + 1, w + 6, 1, C.snow);
}
function wreath(g, cx, cy) {
  for (let a = 0; a < 28; a++) { const t = a / 28 * Math.PI * 2; disc(g, Math.round(cx + Math.cos(t) * 7), Math.round(cy + Math.sin(t) * 7), 2, a % 2 ? C.gar1 : C.gar2); }
  for (let a = 0; a < 7; a++) { const t = a / 7 * Math.PI * 2 + 0.3; R(g, Math.round(cx + Math.cos(t) * 7), Math.round(cy + Math.sin(t) * 7), 1, 1, LIGHTS[a % 4]); }
  R(g, cx - 3, cy + 6, 7, 3, C.red); R(g, cx - 1, cy + 7, 3, 1, '#ff6b6b');
  R(g, cx - 4, cy + 9, 2, 3, C.red); R(g, cx + 3, cy + 9, 2, 3, C.red);
}
function rackArt(g, cx) {
  const x = cx - RACK_W / 2, y = RACK_TOP, w = RACK_W, h = RACK_H;
  R(g, x, y, w, h, C.dark);
  R(g, x + 2, y + 2, w - 4, h - 4, C.rackC);
  for (let yy = y + 4; yy < y + h - 4; yy += 5) {
    R(g, x + 3, yy, w - 6, 4, C.rackA); R(g, x + 3, yy, w - 6, 1, C.rackB);
    for (let v = x + w - 12; v < x + w - 4; v += 2) R(g, v, yy + 2, 1, 1, '#111a33');
  }
  R(g, x + 2, y + h, 3, 1, C.dark); R(g, x + w - 5, y + h, 3, 1, C.dark);
  // snow cap
  R(g, x - 1, y - 2, w + 2, 3, C.snow); R(g, x + 2, y - 3, w - 5, 1, C.snow);
  R(g, x - 1, y + 1, w + 2, 1, C.snow3);
  R(g, x + 4, y + 2, 1, 2, C.snow2); R(g, x + 17, y + 2, 1, 3, C.snow2);
}
function cubeArt(g, cx, top) {
  const w = 46, h = 30, x = cx - w / 2, y = top;
  R(g, x, y, w, h, C.gray3);
  R(g, x + 2, y + 3, w - 4, h - 3, C.gray1);
  for (let yy = y + 4; yy < y + h; yy += 2) for (let xx = x + 3 + ((yy >> 1) & 1) * 2; xx < x + w - 2; xx += 4) R(g, xx, yy, 1, 1, C.gray2);
  R(g, x, y, w, 3, C.snow3); R(g, x, y, w, 1, C.snow2);
  // tinsel
  for (let i = 0; i < w; i += 2) R(g, x + i, y + 3 + ((i >> 1) % 2), 2, 1, (i >> 1) % 2 ? C.red : C.gar2);
  // sticky notes + a holiday card
  R(g, x + 6, y + 9, 6, 6, C.yellow); R(g, x + 6, y + 14, 6, 1, '#c9a52f'); R(g, x + 7, y + 11, 4, 1, '#a88a28');
  R(g, x + 14, y + 11, 5, 5, '#ff9ecf'); R(g, x + 15, y + 13, 3, 1, '#c46b98');
  R(g, x + 31, y + 8, 8, 10, C.snow); R(g, x + 34, y + 10, 2, 4, C.gar2); R(g, x + 33, y + 12, 4, 3, C.gar2); R(g, x + 34, y + 9, 2, 1, C.yellow);
  // snow cap
  R(g, x - 1, y - 2, w + 2, 2, C.snow); R(g, x + 3, y - 3, w - 9, 1, C.snow);
}
function deskArt(g) {
  const x = 122, y = 124, w = 76, h = 26;
  R(g, x, y, w, h, C.dark);
  R(g, x + 1, y + 4, w - 2, h - 4, C.harbor);
  R(g, x + 1, y + h - 3, w - 2, 2, C.harborD);
  R(g, x, y, w, 4, C.snow2); R(g, x, y, w, 1, C.snow); R(g, x, y + 3, w, 1, '#9aa7c2');
  small(g, 'HELP DESK', x + w / 2, y + 9, '#ffffff', 'center', 2);
  // bell
  // candy cane
  R(g, x + w - 8, y - 6, 1, 6, C.red); R(g, x + w - 8, y - 6, 3, 1, C.red); R(g, x + w - 6, y - 5, 1, 1, C.red);
  R(g, x + w - 8, y - 4, 1, 1, '#fff'); R(g, x + w - 8, y - 2, 1, 1, '#fff'); R(g, x + w - 7, y - 6, 1, 1, '#fff');
}
function treeArt(g, cx, base, tree = true, presents = true) {
  if (tree) {
  R(g, cx - 2, base - 6, 4, 6, '#5a3a22');
  const tiers = [[base - 6, 14], [base - 16, 11], [base - 25, 8], [base - 32, 5]];
  for (const [ty, hw] of tiers) for (let i = 0; i < 11; i++) { const ww = Math.round(hw * (i + 1) / 11); R(g, cx - ww, ty - 11 + i, ww * 2, 1, i % 3 === 2 ? C.gar1 : C.gar2); }
  const orn = [[-6, -10], [5, -12], [-3, -19], [4, -22], [0, -29], [-8, -9], [8, -8], [1, -15]];
  orn.forEach(([ox, oy], i) => R(g, cx + ox, base + oy, 2, 2, LIGHTS[i % 4]));
  R(g, cx - 1, base - 46, 2, 5, C.yellow); R(g, cx - 3, base - 44, 6, 1, C.yellow);
  }
  if (!presents) return;
  R(g, cx - 13, base - 6, 9, 7, C.red); R(g, cx - 9, base - 6, 1, 7, C.yellow); R(g, cx - 13, base - 3, 9, 1, C.yellow);
  R(g, cx + 4, base - 5, 8, 6, C.blue); R(g, cx + 7, base - 5, 1, 6, '#fff'); R(g, cx + 4, base - 3, 8, 1, '#fff');
}
function snowmanArt(g, cx, base, hat = true, laptop = true) {
  disc(g, cx, base - 8, 8, C.outline); disc(g, cx, base - 8, 7, C.snow);
  disc(g, cx, base - 21, 6, C.outline); disc(g, cx, base - 21, 5, C.snow);
  disc(g, cx, base - 31, 5, C.outline); disc(g, cx, base - 31, 4, C.snow);
  R(g, cx - 2, base - 33, 1, 1, C.outline); R(g, cx + 1, base - 33, 1, 1, C.outline);
  R(g, cx, base - 31, 3, 1, '#f08a24');
  R(g, cx - 5, base - 26, 10, 2, C.red); R(g, cx + 2, base - 26, 2, 5, C.red);
  if (hat) {
  R(g, cx - 4, base - 37, 8, 1, C.outline); R(g, cx - 3, base - 42, 6, 5, C.outline); R(g, cx - 3, base - 39, 6, 1, C.red);
  }
  R(g, cx, base - 21, 1, 1, C.outline); R(g, cx, base - 18, 1, 1, C.outline);
  if (laptop) {
  R(g, cx - 16, base - 20, 10, 7, '#9aa7c2'); R(g, cx - 15, base - 19, 8, 5, C.blue); R(g, cx - 14, base - 18, 2, 1, '#fff');
  R(g, cx - 18, base - 13, 13, 2, '#9aa7c2');
  }
  R(g, cx - 7, base - 19, 3, 1, '#5a3a22'); // stick arm
}
function buildLayers() {
  let g;
  [LB, g] = mk(W, H);
  R(g, 0, 0, W, H, C.bg);
  for (let x = 20; x < W; x += 40) R(g, x, 24, 1, 70, '#131d39');
  R(g, 0, 94, W, 2, '#0b1226');
  R(g, 0, 96, W, 54, '#1a2443');
  for (let y = 102; y < 150; y += 8) R(g, 0, y, W, 1, '#172040');
  for (let x = 8; x < W; x += 16) R(g, x, 96, 1, 54, '#172040');
  windowArt(g, 74, 32, 28, 36, true); windowArt(g, 218, 32, 28, 36, false);
  R(g, 159, 36, 2, 2, '#6b5a3a');
  R(g, 146, 64, 28, 11, C.dark); R(g, 147, 65, 26, 9, '#2a3560');
  small(g, 'IT UNIT', 160, 67, C.yellow, 'center');

  [LR, g] = mk(W, H);
  for (const s of SPOTS) if (s.kind === 'rack') rackArt(g, s.cx);

  [LF, g] = mk(W, H);
  cubeArt(g, 70, 120); cubeArt(g, 250, 120); deskArt(g);


  [LS, g] = mk(W, H);
  for (let x = 0; x < W; x++) {
    const top = 152 + Math.round(2 * Math.sin(x / 9) + 1.5 * Math.sin(x / 3.7));
    R(g, x, top, 1, H - top, C.snow);
    R(g, x, top + 1 + ((x * 7) % 3), 1, 1, C.snow2);
  }
  R(g, 0, H - 4, W, 4, C.snow3);
  for (let x = 6; x < W; x += 11) R(g, x, 166 + (x % 3) * 3, 2, 1, C.snow2);
  // snowball pile
  const pile = [[152, 173], [160, 173], [168, 173], [156, 168], [164, 168], [160, 163]];
  for (const [px, py] of pile) { disc(g, px, py, 4, '#9fb0cf'); disc(g, px - 1, py - 1, 3, '#ffffff'); R(g, px - 2, py - 2, 1, 1, '#ffffff'); }
}

/* ---------- easter-egg props (no points) ---------- */
// GP = props in the game office, CP = props on the start screen (same art, shifted)
const PROP = {};
const GP = { sx: 0, sy: 0, tx: 0, ty: 0, wreath: true, bell: true, ground: x => 152 + Math.round(2 * Math.sin(x / 9) + 1.5 * Math.sin(x / 3.7)) };
const CP = { sx: 10, sy: 6, tx: -10, ty: 12, wreath: false, bell: false, ground: x => 144 + Math.round(2 * Math.sin(x / 11) + 1.5 * Math.sin(x / 4.3)) };
function buildProps() {
  let g;
  [PROP.wreathImg, g] = mk(24, 24); wreath(g, 12, 11);
  [PROP.treeImg, g] = mk(32, 50); treeArt(g, 16, 48, true, false);
  [PROP.presentsImg, g] = mk(40, 12); treeArt(g, 20, 10, false, true);
  [PROP.presentsRed, g] = mk(40, 12); R(g, 7, 4, 9, 7, C.red); R(g, 11, 4, 1, 7, C.yellow); R(g, 7, 7, 9, 1, C.yellow);
  [PROP.snowImg, g] = mk(26, 48); snowmanArt(g, 13, 46, false, false);
  [PROP.hatImg, g] = mk(8, 6);
  R(g, 0, 5, 8, 1, C.outline); R(g, 1, 0, 6, 5, C.outline); R(g, 1, 3, 6, 1, C.red);
  const laptop = cracked => {
    const [c, lg] = mk(13, 9);
    R(lg, 2, 0, 10, 7, '#9aa7c2'); R(lg, 0, 7, 13, 2, '#9aa7c2');
    if (!cracked) { R(lg, 3, 1, 8, 5, C.blue); R(lg, 4, 2, 2, 1, '#fff'); }
    else {
      R(lg, 3, 1, 8, 5, '#0c1a3a');
      for (const [x, y] of [[4,1],[5,2],[6,2],[7,3],[6,4],[5,5],[8,3],[9,2],[10,1],[8,4],[9,5],[4,3],[3,4]]) R(lg, x, y, 1, 1, '#ffffff');
      R(lg, 10, 4, 1, 1, '#8fa6d9'); R(lg, 3, 2, 1, 1, '#8fa6d9');
    }
    return c;
  };
  PROP.laptopImg = laptop(false); PROP.laptopCracked = laptop(true);
  resetProps(GP); resetProps(CP);
}
function resetProps(P) {
  P.hat = { state: 'on', x: 22 + P.sx, y: 112 + P.sy, vx: 0, vy: 0, bounced: false };
  P.wr = { state: 'wall', off: 0, vy: 0, bounced: false, shake: 0, tilt: 0 };
  P.treeShake = 0; P.bellT = 0; P.cracked = false;
}
function updateProps(P, dt) {
  const h = P.hat;
  if (h.state === 'fall') {
    h.vy += 0.00045 * dt; h.x += h.vx * dt; h.y += h.vy * dt;
    const land = P.ground(Math.round(h.x) + 3) - 5;
    if (h.y >= land) { h.y = land; if (!h.bounced) { h.bounced = true; h.vy = -h.vy * 0.3; h.vx *= 0.5; SFX.plop(); } else { h.state = 'ground'; } }
  }
  const w = P.wr;
  if (w.shake > 0) { w.shake -= dt; if (w.shake <= 0 && w.state === 'shake') { w.state = 'fall'; w.vy = 0.02; } }
  if (w.state === 'fall') {
    w.vy += 0.0005 * dt; w.off += w.vy * dt;
    if (w.bounced) w.tilt = Math.min(0.42, w.tilt + dt * 0.003);
    if (w.off >= 39) { w.off = 39; if (!w.bounced) { w.bounced = true; w.vy = -w.vy * 0.25; SFX.thud(); } else { w.state = 'down'; w.tilt = 0.42; } }
  }
  if (P.treeShake > 0) P.treeShake -= dt;
  if (P.bellT > 0) P.bellT -= dt;
}
function drawWreath(g) {
  const w = GP.wr;
  const sx = w.shake > 0 ? (Math.floor(w.shake / 40) % 2 ? 1 : -1) : 0;
  if (!w.tilt) { g.drawImage(PROP.wreathImg, 148 + sx, 35 + Math.round(w.off)); return; }
  g.save();
  g.translate(160 + sx, 46 + Math.round(w.off));
  g.rotate(w.tilt);
  g.drawImage(PROP.wreathImg, -12, -11);
  g.restore();
}
function drawFrontProps(g, P) {
  if (P.bell) {
    const ding = P.bellT > 0, wob = ding ? (Math.floor(P.bellT / 50) % 2 ? 1 : -1) : 0;
    R(g, 128, 123, 7, 1, '#8a6a1a');
    R(g, 129 + wob, 121, 5, 2, C.yellow); R(g, 130 + wob, 121, 1, 1, '#fff3b0');
    R(g, 131 + wob, ding && P.bellT > 450 ? 121 : 120, 1, 1, C.yellow);
    if (ding && P.bellT > 200) { R(g, 126, 120, 1, 1, '#fff'); R(g, 137, 120, 1, 1, '#fff'); R(g, 125, 118, 1, 1, '#fff'); R(g, 138, 118, 1, 1, '#fff'); }
  }
  const sh = P.treeShake > 0 ? (Math.floor(P.treeShake / 45) % 2 ? 1 : -1) : 0;
  g.drawImage(PROP.treeImg, 284 + P.tx + sh, 104 + P.ty);
  if (P === GP && gift.state !== 'wrapped') g.drawImage(PROP.presentsRed, 280, 142);
  else {
    const wx = P === GP && gift.wob > 0 ? (Math.floor(gift.wob / 50) % 2 ? 1 : -1) : 0;
    g.drawImage(PROP.presentsRed, 280 + P.tx, 142 + P.ty);
    g.drawImage(PROP.presentsImg, 24, 0, 16, 12, 304 + P.tx + wx, 142 + P.ty, 16, 12);
  }
  g.drawImage(PROP.snowImg, 13 + P.sx, 108 + P.sy);
  g.drawImage(P.cracked ? PROP.laptopCracked : PROP.laptopImg, 8 + P.sx, 134 + P.sy);
}
function drawBlowerGlow(g, x, y) {
  const cx = x + 11, cy = y + 9, p = (Math.sin(T / 170) + 1) / 2;
  const r = 12 + Math.round(p * 4);
  g.globalAlpha = 0.10 + p * 0.06; disc(g, cx, cy, r + 4, C.yellow);
  g.globalAlpha = 0.16 + p * 0.10; disc(g, cx, cy, r, C.yellow);
  g.globalAlpha = 0.18 + p * 0.12; disc(g, cx, cy, r - 5, '#fff3b0');
  g.globalAlpha = 1;
}
const SPARKS = [[-5, 1], [26, 3], [-4, 13], [25, 15], [10, -5], [3, 19], [19, -2], [-8, 7]];
function drawBlowerSparks(g, x, y) {
  SPARKS.forEach(([dx, dy], i) => {
    const v = Math.sin(T / 110 + i * 1.9);
    if (v < 0.1) return;
    const sx = x + dx, sy = y + dy, arm = v > 0.7 ? 2 : 1;
    R(g, sx - arm, sy, arm * 2 + 1, 1, C.yellow); R(g, sx, sy - arm, 1, arm * 2 + 1, C.yellow);
    R(g, sx, sy, 1, 1, '#ffffff');
  });
}
function drawGiftBlower(g) {
  if (gift.state !== 'open') return;
  if (gift.t < 1500 && Math.floor(gift.t / 90) % 2) return; // blinking out
  const x = Math.round(gift.x), y = Math.round(gift.y);
  if (gift.landed) drawBlowerGlow(g, x, y);
  g.drawImage(BLOWER_IMG, x, y);
  if (gift.landed) drawBlowerSparks(g, x, y);
}
function drawHat(g, P) {
  const h = P.hat;
  g.drawImage(PROP.hatImg, Math.round(h.x), Math.round(h.y));
}
function hitProp(P, x, y) {
  const lx = x - P.sx, ly = y - P.sy, tx = x - P.tx, ty = y - P.ty;
  if (lx >= 7 && lx <= 21 && ly >= 133 && ly <= 143) { // laptop
    if (!P.cracked) { P.cracked = true; SFX.crack(); }
    return true;
  }
  if (lx >= 16 && lx <= 36 && ly >= 108 && ly <= 154) { // snowman
    const h = P.hat;
    if (h.state === 'on') { h.state = 'fall'; h.vx = 0.02; h.vy = -0.09; SFX.whoosh(); }
    return true;
  }
  if (P.wreath && Math.hypot(x - 160, y - (46 + P.wr.off)) <= 11) { // wreath
    const w = P.wr;
    if (w.state === 'wall') { w.state = 'shake'; w.shake = 360; SFX.jingle2(); }
    else if (w.state === 'down') w.shake = 300;
    return true;
  }
  if (tx >= 285 && tx <= 315 && ty >= 104 && ty <= 152) { P.treeShake = 520; SFX.jingle2(); return true; } // tree
  if (P.bell && x >= 125 && x <= 138 && y >= 116 && y <= 125) { // bell
    P.bellT = 600; SFX.ding();
    floaters.push({ str: 'DING!', x: 131, y: 110, t: 0, col: C.yellow, small: true, center: true });
    if (P === GP && state === 'play') bellEasterEgg();
    return true;
  }
  return false;
}

/* ---------- audio ---------- */
let AC = null, muted = false, noiseBuf = null;
function audio() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } }
  if (AC && AC.state === 'suspended') AC.resume();
}
function tone(f0, f1, dur, type = 'square', vol = 0.05, delay = 0) {
  if (!AC || muted) return;
  const t = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t);
  if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur + 0.03);
}
function noise(dur, f0, f1, vol, type = 'bandpass') {
  if (!AC || muted) return;
  if (!noiseBuf) { noiseBuf = AC.createBuffer(1, AC.sampleRate * 0.5, AC.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const t = AC.currentTime, s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  s.buffer = noiseBuf; f.type = type; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(AC.destination); s.start(t); s.stop(t + dur + 0.03);
}
const SFX = {
  toss() { noise(0.12, 2600, 700, 0.10); },
  splat() { noise(0.16, 1100, 180, 0.30, 'lowpass'); },
  hit() { tone(520, 900, 0.09, 'square', 0.045); },
  bug() { [660, 880, 1320, 1760].forEach((f, i) => tone(f, null, 0.08, 'square', 0.045, i * 0.055)); },
  combo() { tone(990, 1480, 0.1, 'triangle', 0.07); },
  tick() { tone(880, null, 0.05, 'square', 0.03); },
  count() { tone(440, null, 0.12, 'square', 0.05); },
  pop(i) { tone(523 * Math.pow(1.26, i), 784 * Math.pow(1.26, i), 0.07, 'square', 0.035); },
  start() { tone(988, null, 0.07, 'square', 0.05); tone(1319, null, 0.16, 'square', 0.05, 0.07); },
  ding() { if (!AC || muted) return; tone(1760, null, 1.1, 'sine', 0.09); tone(2637, null, 0.7, 'sine', 0.035); tone(3520, null, 0.3, 'sine', 0.02); },
  jingle2() { for (let i = 0; i < 6; i++) tone(2000 + Math.random() * 1400, null, 0.12, 'triangle', 0.03, i * 0.05); },
  crack() { noise(0.09, 6000, 2500, 0.25, 'highpass'); tone(2800, 900, 0.08, 'square', 0.03); tone(440, null, 0.14, 'square', 0.04, 0.16); tone(311, null, 0.22, 'square', 0.04, 0.31); },
  whoosh() { noise(0.18, 1500, 400, 0.08); },
  plop() { noise(0.1, 700, 150, 0.2, 'lowpass'); },
  thud() { noise(0.14, 400, 80, 0.35, 'lowpass'); tone(110, 55, 0.15, 'triangle', 0.08); },
  power() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, null, 0.07, 'square', 0.045, i * 0.045)); },
  naughty() { [[392, 0.18], [370, 0.18], [349, 0.18], [330, 0.5]].reduce((t, [f, d]) => { tone(f, f * 0.97, d, 'sawtooth', 0.045, t); return t + d * 0.9; }, 0.05); },
  pop() { noise(0.12, 3000, 500, 0.3); [880, 1175, 1568].forEach((f, i) => tone(f, null, 0.08, 'square', 0.04, 0.05 + i * 0.05)); },
  blipOut() { tone(1200, 200, 0.25, 'square', 0.035); },
  blow() { noise(0.07, 3000, 900, 0.07); },
  hover() { tone(1900, null, 0.022, 'square', 0.018); },
  quit() { [784, 587, 392].forEach((f, i) => tone(f, null, 0.09, 'square', 0.045, i * 0.08)); },
  go() { tone(523, null, 0.08, 'square', 0.04); tone(784, null, 0.14, 'square', 0.04, 0.09); },
  jingle() { // "Jingle Bells" (public domain, 1857)
    const n = { E: 659.25, G: 783.99, C: 523.25, D: 587.33 };
    const seq = [['E',1],['E',1],['E',2],['E',1],['E',1],['E',2],['E',1],['G',1],['C',1.5],['D',.5],['E',4]];
    let t = 0.1; for (const [k, d] of seq) { tone(n[k], null, d * 0.15, 'square', 0.045, t); t += d * 0.17; }
  }
};


/* ---------- background music (traditional carols, public domain) ---------- */
const NOTE = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
const midi = n => { const m = n.match(/^([A-G]#?)(\d)$/); return 12 * (+m[2] + 1) + NOTE[m[1]]; };
const mfreq = m => 440 * Math.pow(2, (m - 69) / 12);
const CHORDS = { C: ['C', 'E', 'G'], F: ['F', 'A', 'C'], G: ['G', 'B', 'D'], D: ['D', 'F#', 'A'], A: ['A', 'C#', 'E'], B: ['B', 'D#', 'F#'], Em: ['E', 'G', 'B'] };
// Gameplay: "Deck the Halls" (4/4)
const DECK_P1 = [
  { mel: [['G5',1.5],['F5',.5],['E5',1],['D5',1]], ch: ['C','C','C','C'] },
  { mel: [['C5',1],['D5',1],['E5',1],['C5',1]], ch: ['C','C','C','C'] },
  { mel: [['D5',.5],['E5',.5],['F5',.5],['D5',.5],['E5',1.5],['D5',.5]], ch: ['G','G','G','G'] },
  { mel: [['C5',1],['B4',1],['C5',2]], ch: ['C','G','C','C'] }
];
const DECK_P3 = [
  { mel: [['D5',1.5],['E5',.5],['F5',1],['D5',1]], ch: ['G','G','G','G'] },
  { mel: [['E5',1.5],['F5',.5],['G5',1],['D5',1]], ch: ['C','C','G','G'] },
  { mel: [['E5',.5],['F#5',.5],['G5',1],['A5',.5],['B5',.5],['C6',1]], ch: ['D','D','D','D'] },
  { mel: [['B5',1],['A5',1],['G5',2]], ch: ['G','G','G','G'] }
];
const DECK_P4 = [DECK_P1[0], DECK_P1[1],
  { mel: [['A5',.5],['A5',.5],['A5',.5],['A5',.5],['G5',1.5],['F5',.5]], ch: ['F','F','F','F'] },
  { mel: [['E5',1],['D5',1],['C5',2]], ch: ['G','G','C','C'] }
];
// Title screen: "We Wish You a Merry Christmas" (3/4)
const WISH = [
  { mel: [['G5',1],['G5',.5],['A5',.5],['G5',.5],['F#5',.5]], ch: ['G','G','G'] },
  { mel: [['E5',1],['E5',1],['E5',1]], ch: ['C','C','C'] },
  { mel: [['A5',1],['A5',.5],['B5',.5],['A5',.5],['G5',.5]], ch: ['A','A','A'] },
  { mel: [['F#5',1],['D5',1],['D5',1]], ch: ['D','D','D'] },
  { mel: [['B5',1],['B5',.5],['C6',.5],['B5',.5],['A5',.5]], ch: ['B','B','B'] },
  { mel: [['G5',1],['E5',1],['D5',.5],['D5',.5]], ch: ['Em','Em','Em'] },
  { mel: [['E5',1],['A5',1],['F#5',1]], ch: ['C','C','D'] },
  { mel: [['G5',2],['D5',1]], ch: ['G','G','G'] },
  { mel: [['G5',1],['G5',1],['G5',1]], ch: ['G','G','G'] },
  { mel: [['F#5',2],['F#5',1]], ch: ['D','D','D'] },
  { mel: [['G5',1],['F#5',1],['E5',1]], ch: ['Em','Em','Em'] },
  { mel: [['D5',2],['A5',1]], ch: ['D','D','D'] },
  { mel: [['B5',1],['A5',.5],['A5',.5],['G5',.5],['G5',.5]], ch: ['G','G','G'] },
  { mel: [['D6',1],['D5',1],['D5',.5],['D5',.5]], ch: ['D','D','D'] },
  { mel: [['E5',1],['A5',1],['F#5',1]], ch: ['C','C','D'] },
  { mel: [['G5',2],['D5',1]], ch: ['G','G','G'] }
];
function buildSong(bars, bpm, style) {
  const ev = []; let b = 0;
  for (const bar of bars) {
    let t = b;
    for (const [n, d] of bar.mel) { ev.push({ beat: t, v: 'lead', m: midi(n), d }); t += d; }
    const n = bar.ch.length;
    for (let i = 0; i < n; i++) {
      const ch = CHORDS[bar.ch[i]];
      if (style === 'waltz') {
        if (i === 0) ev.push({ beat: b, v: 'bass', m: midi(ch[0] + '3'), d: 0.9 });
        else { ev.push({ beat: b + i, v: 'pah', m: midi(ch[1] + '4'), d: 0.35 }); ev.push({ beat: b + i, v: 'pah', m: midi(ch[2] + '4'), d: 0.35 }); }
        for (let k = 0; k < 2; k++) ev.push({ beat: b + i + k * 0.5, v: 'arp', m: midi(ch[(i * 2 + k) % 3] + '5'), d: 0.4 });
      } else {
        ev.push({ beat: b + i, v: 'bass', m: midi(ch[i % 2 === 0 ? 0 : 2] + '3') - (i % 2 === 0 ? 0 : 12), d: 0.9 });
        ev.push({ beat: b + i + 0.5, v: 'hat', d: 0.1 });
        for (let k = 0; k < 4; k++) ev.push({ beat: b + i + k * 0.25, v: 'arp', m: midi(ch[k % 3] + '4') + (k === 3 ? 12 : 0), d: 0.2 });
      }
    }
    b += n;
  }
  ev.sort((p, q) => p.beat - q.beat);
  return { events: ev, beats: b, beat: 60 / bpm };
}
const SONGS = {
  game: buildSong([...DECK_P1, ...DECK_P1, ...DECK_P3, ...DECK_P4], 144, 'drive'),
  title: buildSong(WISH, 132, 'waltz')
};
let musicGain = null, pulseWave = null;
const MUSIC = { on: false, name: null, song: null, idx: 0, loopStart: 0, timer: null, run: null };
function musicNode() {
  if (!musicGain) { musicGain = AC.createGain(); musicGain.gain.value = muted ? 0 : 1; musicGain.connect(AC.destination); }
  if (!pulseWave) {
    const n = 32, re = new Float32Array(n), im = new Float32Array(n), duty = 0.25;
    for (let k = 1; k < n; k++) { re[k] = (2 / (k * Math.PI)) * Math.sin(2 * k * Math.PI * duty); im[k] = (2 / (k * Math.PI)) * (1 - Math.cos(2 * k * Math.PI * duty)); }
    pulseWave = AC.createPeriodicWave(re, im);
  }
}
function playVoice(ev, t, out, beat) {
  const dur = ev.d * beat;
  if (ev.v === 'hat') {
    const src = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
    src.buffer = noiseBuf; f.type = 'highpass'; f.frequency.value = 7000;
    g.gain.setValueAtTime(0.025, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
    src.connect(f).connect(g).connect(out); src.start(t); src.stop(t + 0.05);
    return;
  }
  const o = AC.createOscillator(), g = AC.createGain();
  const vol = { lead: 0.045, bass: 0.07, arp: 0.012, pah: 0.014 }[ev.v];
  if (ev.v === 'bass') o.type = 'triangle'; else o.setPeriodicWave(pulseWave);
  o.frequency.setValueAtTime(mfreq(ev.m), t);
  const len = ev.v === 'lead' ? dur * 0.88 : dur;
  g.gain.setValueAtTime(vol, t);
  g.gain.setValueAtTime(vol * (ev.v === 'lead' ? 0.8 : 1), t + Math.min(0.05, len * 0.5));
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(out); o.start(t); o.stop(t + len + 0.02);
}
function musicTick() {
  if (!MUSIC.on || !AC) return;
  const S = MUSIC.song, ahead = AC.currentTime + 0.15;
  for (;;) {
    const ev = S.events[MUSIC.idx];
    const t = MUSIC.loopStart + ev.beat * S.beat;
    if (t > ahead) break;
    if (t >= AC.currentTime - 0.02) playVoice(ev, t, MUSIC.run, S.beat);
    MUSIC.idx++;
    if (MUSIC.idx >= S.events.length) { MUSIC.idx = 0; MUSIC.loopStart += S.beats * S.beat; }
  }
}
function musicStart(name, offset = 0) {
  if (!AC) return;
  musicStop();
  musicNode();
  if (!noiseBuf) { noiseBuf = AC.createBuffer(1, AC.sampleRate * 0.5, AC.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  MUSIC.run = AC.createGain(); MUSIC.run.gain.value = 1; MUSIC.run.connect(musicGain);
  const S = SONGS[name];
  MUSIC.on = true; MUSIC.name = name; MUSIC.song = S; MUSIC.loopStart = AC.currentTime + 0.1 - offset;
  MUSIC.idx = 0; while (MUSIC.idx < S.events.length && S.events[MUSIC.idx].beat * S.beat < offset) MUSIC.idx++;
  if (MUSIC.idx >= S.events.length) { MUSIC.idx = 0; MUSIC.loopStart += S.beats * S.beat; }
  MUSIC.timer = setInterval(musicTick, 25); musicTick();
}
function musicStop() {
  MUSIC.on = false; MUSIC.name = null;
  if (MUSIC.timer) { clearInterval(MUSIC.timer); MUSIC.timer = null; }
  if (MUSIC.run && AC) { const r = MUSIC.run; r.gain.setTargetAtTime(0, AC.currentTime, 0.03); setTimeout(() => { try { r.disconnect(); } catch (e) {} }, 400); MUSIC.run = null; }
}
let musicHeld = null;
function musicPause() {
  if (!AC || !MUSIC.on) return;
  const S = MUSIC.song, len = S.beats * S.beat;
  musicHeld = { name: MUSIC.name, offset: ((AC.currentTime - MUSIC.loopStart) % len + len) % len };
  musicStop();
}
function musicResume() {
  if (!musicHeld) return;
  const h = musicHeld; musicHeld = null;
  musicStart(h.name, h.offset);
}
function toggleMute() {
  muted = !muted;
  if (musicGain && AC) musicGain.gain.setTargetAtTime(muted ? 0 : 1, AC.currentTime, 0.02);
}
document.addEventListener('visibilitychange', () => {
  if (!AC) { if (document.hidden && state === 'play') paused = true; return; }
  if (document.hidden) { if (state === 'play' && !paused && !TR) setPaused(true); AC.suspend(); }
  else AC.resume();
});

/* ---------- state ---------- */
const ROUND_MS = 60000, READY_MS = 3500, GO_MS = 500;
let state = 'loading', T = 0;
let score, best = 0, combo, mult, throws, hits, bugs, timeLeft, ready, elapsed;
let paused = false;
let blowerT = 0, blowerFire = 0, blowerAt = 0, blowerNaturalDone = false;
let gift = { state: 'wrapped', t: 0, wob: 0 }; // blue present: wrapped -> open (blower inside) -> taken | gone
const GIFT_MS = 5000;
const BLOWER_MS = 5000;
/* scene transitions: pixel-block wipe out, switch scene at the midpoint, wipe back in */
let TR = null, titleFadeStart = -9999;
const TR_MS = 700;
function transitionTo(fn, ms = TR_MS) { if (TR) return; TR = { t: 0, fn, switched: false, ms }; }
function updateTransition(dt) {
  if (!TR) return;
  TR.t += dt;
  if (!TR.switched && TR.t >= TR.ms / 2) { TR.switched = true; TR.fn(); }
  if (TR.t >= TR.ms) TR = null;
}
function drawTransition(g) {
  if (!TR) return;
  const p = Math.min(1, TR.t / TR.ms), out = p < 0.5;
  const a = out ? p * 2 : (1 - p) * 2;
  const B = 16, cols = W / B, rows = Math.ceil(H / B);
  g.fillStyle = C.dark;
  for (let by = 0; by < rows; by++) for (let bx = 0; bx < cols; bx++) {
    let d = (bx + by) / (cols + rows) * 0.5;
    if (!out) d = 0.5 - d;
    const local = Math.max(0, Math.min(1, (a - d) / 0.5));
    const sz = Math.round(local * B);
    if (sz > 0) g.fillRect(bx * B + ((B - sz) >> 1), by * B + ((B - sz) >> 1), sz, sz);
  }
}
let actives = [], balls = [], parts = [], floaters = [], bubbles = [], decals = [], spawnT, lastSpot, bag, flurryT, lastTick, shake, overT, newBest;
const mouse = { x: 160, y: 90, on: false };
try { best = parseInt(localStorage.getItem('gcls-it-snowball-best') || '0', 10) || 0; } catch (e) { best = 0; }

const QUIPS_BY = {
  'MARK A.':  ['PACKET LOSS!', 'MY PING JUST SPIKED!', "THAT'S NOT IN MY ACL!", 'TRACEROUTE THAT!', 'SNOW ON THE SWITCHES!', 'LINK DOWN! LINK DOWN!'],
  'MIKEL':    ['COLD BOOT!', 'SERVER DOWN! ME TOO!', 'RAID FAILURE!', 'FROZEN LIKE A VM!', 'UNSCHEDULED DOWNTIME!', 'RESTORE FROM BACKUP!'],
  'BRYSON':   ['FIREWALL BREACHED!', 'WHO OPENED THIS PORT?', 'DENY ALL SNOWBALLS!', 'BANDWIDTH OVERLOAD!', 'REROUTING!', 'SENIOR-LEVEL BRRR!'],
  'SAVANNAH': ['IS THIS MIC ON?', 'FEEDBACK! FEEDBACK!', 'NO SIGNAL!', 'WRONG INPUT!', 'CHECK, CHECK... BRRR!', 'WHO UNPLUGGED HDMI?'],
  'MARK K.':  ['TRY REBOOTING ME!', "I'LL REIMAGE THAT!", 'BLUE SCREEN OF SNOW!', 'WARRANTY VOID!', 'PLUG ME BACK IN!', 'OFF AND ON AGAIN?'],
  'JERRY':    ['WHO APPROVED THIS?', 'SEE ME IN MY OFFICE!', 'NOT IN THE BUDGET!', 'SUBMIT A TICKET!', "THAT'S A P1 ISSUE!", "I'LL ESCALATE THIS!"],
  'BRIAN':    ["YOU'RE BREAKING UP!", 'DID MY CAMERA FREEZE?', 'CAN EVERYONE SEE ME?', 'LAG SPIKE!', "I'M ON MUTE!", 'VIRTUALLY FROZEN!'],
  'SHAWN':    ['MERGE CONFLICT!', 'WORKS ON MY MACHINE', 'CLEAR YOUR CACHE!', '404: WARMTH NOT FOUND', 'PUSHED TO PROD!', "THAT'S A HOTFIX!"],
  'MARY':     ['OVERDUE!', "THAT'S ON HOLD!", 'CHECKED OUT COLD!', 'RECORD NOT FOUND!', 'WRONG CALL NUMBER!', "KOHA WON'T LIKE THIS"],
  'AHMAD':    ['ESCALATED TO TIER II!', 'DRIVERS NOT FOUND!', "I'LL SWAP THE PARTS!", 'ANOTHER DEAD MONITOR!', 'PATCH INCOMING!', 'TONER LOW... BRRR!'],
  'DOUG':     ['MY CSS!', "IT'S NOT RESPONSIVE!", 'CTRL+Z! CTRL+Z!', "THAT'S NOT IN SCOPE!", 'BROKEN LINK!', 'MISSING ALT TEXT!']
};
const quipBags = {};
function nextQuip(name) {
  const list = QUIPS_BY[name] || ['BRRR!'];
  let bag = quipBags[name];
  if (!bag || !bag.length) { bag = quipBags[name] = list.slice().sort(() => Math.random() - 0.5); }
  return bag.pop();
}

function shuffleBag() { bag = TEAM.map((_, i) => i).sort(() => Math.random() - 0.5); }
function nextPerson() {
  for (let tries = 0; tries < 30; tries++) {
    if (!bag.length) shuffleBag();
    const i = bag.shift();
    if (!actives.some(a => a.who === i)) return i;
    bag.push(i);
  }
  return (Math.random() * TEAM.length) | 0;
}

function startGame() {
  score = 0; combo = 0; mult = 1; throws = 0; hits = 0; bugs = 0;
  timeLeft = ROUND_MS; ready = READY_MS; elapsed = 0;
  actives = []; balls = []; parts = []; floaters = []; bubbles = []; decals = [];
  spawnT = 300; lastSpot = null; flurryT = 0; lastTick = 99; shake = 0; newBest = false;
  TEAM.forEach(t => t.hits = 0); shuffleBag(); paused = false; resetProps(GP);
  santaHits = 0; bellStage = 0; deskNote = null;
  blowerT = 0; blowerFire = 0; blowerAt = rand(15000, 38000); blowerNaturalDone = false;
  gift = { state: 'wrapped', t: 0, wob: 0 };
  howto = null;
  state = 'play';
  musicStart('game');
}
function endGame() {
  state = 'over'; overT = 0; actives = []; balls = []; blowerT = 0;
  if (score > best) { best = score; newBest = true; try { localStorage.setItem('gcls-it-snowball-best', String(best)); } catch (e) {} }
  musicStop();
  SFX.jingle();
}
function rankFor(s) {
  if (s < 1500) return 'SNOW INTERN';
  if (s < 4000) return 'FLURRY TECH';
  if (s < 8000) return 'FROST ADMIN';
  if (s < 13000) return 'BLIZZARD ENGINEER';
  return 'CHIEF SNOW OFFICER';
}

/* ---------- gameplay ---------- */
function progress() { return Math.min(1, elapsed / ROUND_MS); }
function spawn() {
  const p = progress(), e = Math.pow(p, 1.6);
  const frenzy = blowerT > 0; // snow blower active: faster, more frequent pop-ups
  const maxA = frenzy ? 6 : 1 + Math.floor(e * 3.5);
  const nextSpawn = () => frenzy ? rand(110, 190) : lerp(1300, 400, e) * rand(0.75, 1.25);
  if (actives.length < maxA) {
    const free = SPOTS.filter(s => s !== lastSpot && !actives.some(a => a.spot === s) && !(deskNote && s === DESK_SPOT));
    if (free.length) {
      const s = pick(free);
      const isBlower = !blowerNaturalDone && gift.state === 'wrapped' && blowerT <= 0 && elapsed >= blowerAt && elapsed <= 45000;
      const isBug = !isBlower && elapsed > 8000 && Math.random() < 0.11 && !actives.some(a => a.bug);
      if (isBlower) {
        blowerNaturalDone = true;
        actives.push({ spot: s, bug: false, blower: true, who: -1, phase: 'rise', t: 0, vis: 0, max: BLH + 4, upTime: 2200, splat: null });
        lastSpot = s; spawnT = nextSpawn(); return;
      }
      const isSanta = !isBug && elapsed > 6000 && Math.random() < 0.07 && !actives.some(a => a.santa);
      if (isSanta) {
        actives.push({ spot: s, bug: false, santa: true, who: -1, phase: 'rise', t: 0, vis: 0, max: 27, upTime: frenzy ? rand(650, 850) : lerp(2300, 1100, e) * rand(0.9, 1.1), splat: null });
        lastSpot = s; spawnT = nextSpawn(); return;
      }
      actives.push({
        spot: s, bug: isBug, who: isBug ? -1 : nextPerson(), phase: 'rise', t: 0, vis: 0,
        max: isBug ? 13 : 27, upTime: frenzy ? rand(650, 850) : isBug ? Math.max(1600, 1.25 * lerp(2300, 900, e)) : lerp(2300, 900, e) * rand(0.85, 1.15), splat: null
      });
      lastSpot = s;
    }
  }
  spawnT = nextSpawn();
}
function actorBox(a) {
  const s = a.spot, w = a.bug ? 13 : a.blower ? BLW : SW;
  const left = s.cx - Math.floor(w / 2);
  const top = s.top + 2 - a.vis;
  const bottom = s.top - (s.kind === 'rack' ? 2 : 0);
  return { left, top, w, bottom };
}
function throwBall(x, y) {
  if (balls.filter(b => !b.auto).length >= 4) return;
  const d = Math.hypot(x - ORIGIN.x, y - ORIGIN.y);
  balls.push({ x0: ORIGIN.x, y0: ORIGIN.y, x1: x, y1: y, t: 0, dur: 170 + d * 0.3, arc: 8 + d * 0.12 });
  throws++; SFX.toss();
}
function makeSplat(r) {
  const pts = [];
  for (let dy = -r; dy <= r; dy++) for (let dx = -r - 1; dx <= r + 1; dx++) {
    const dd = (dx * dx) / 1.3 + dy * dy;
    if (dd <= r * r * 0.55 || (dd <= r * r * 1.1 && Math.random() < 0.55)) pts.push([dx, dy, Math.random() < 0.25 ? C.snow2 : '#ffffff']);
  }
  return pts;
}
function burst(x, y, n) {
  for (let i = 0; i < n; i++) parts.push({ x, y, vx: rand(-0.09, 0.09), vy: rand(-0.12, -0.02), life: rand(300, 600), t: 0, col: Math.random() < 0.3 ? C.snow3 : '#fff' });
}
function resolve(b) {
  const x = Math.round(b.x1), y = Math.round(b.y1);
  if (state !== 'play') return;
  const cands = actives.filter(a => a.phase !== 'hit' && a.phase !== 'gone' && a.vis >= 3).sort((p, q) => q.spot.top - p.spot.top);
  for (const a of cands) {
    const bx = actorBox(a);
    if (x >= bx.left - 2 && x <= bx.left + bx.w + 1 && y >= bx.top - 2 && y <= bx.bottom) { hitActor(a, x, y, bx, b.auto); return; }
  }
  if (hitGift(x, y) || hitProp(GP, x, y)) { decals.push({ x, y, t: 0, pts: makeSplat(2) }); burst(x, y, 6); SFX.splat(); return; }
  decals.push({ x, y, t: 0, pts: makeSplat(2) });
  if (b.auto) { burst(x, y, 4); return; }
  combo = 0; mult = 1;
  burst(x, y, 5); SFX.splat();
}
function activateBlower(fx, fy) {
  blowerT = BLOWER_MS; blowerFire = 0; SFX.power(); shake = 90; spawnT = Math.min(spawnT, 120);
  floaters.push({ str: 'SNOW BLOWER!', x: Math.max(52, Math.min(W - 52, fx)), y: fy, t: 0, col: C.blue, small: false, center: true });
}
/* the blue present under the tree hides a second snow blower */
const GIFT_BOX = { x: 304, y: 147, w: 8, h: 6 };
const GIFT_LAND_Y = 143;
function hitGift(x, y) {
  if (gift.state === 'open' && x >= gift.x - 1 && x <= gift.x + BLW && y >= gift.y - 1 && y <= gift.y + BLH) {
    gift.state = 'taken'; activateBlower(gift.x + BLW / 2, gift.y - 8); burst(x, y, 12); return true;
  }
  if (gift.state === 'wrapped' && x >= GIFT_BOX.x - 1 && x <= GIFT_BOX.x + GIFT_BOX.w && y >= GIFT_BOX.y - 2 && y <= GIFT_BOX.y + GIFT_BOX.h) {
    if (blowerT > 0) { gift.wob = 400; SFX.plop(); return true; } // power-up already running: the wrapper holds
    gift.state = 'open'; gift.t = GIFT_MS; SFX.pop();
    Object.assign(gift, { x: 297, y: 136, vx: -0.012, vy: -0.17, bounces: 0, landed: false });
    const cx = GIFT_BOX.x + 4, cy = GIFT_BOX.y + 3;
    for (let i = 0; i < 26; i++) parts.push({ x: cx, y: cy, vx: rand(-0.12, 0.12), vy: rand(-0.2, -0.04), life: rand(500, 900), t: 0, col: pick([C.blue, C.blue, '#ffffff', '#ffffff', C.yellow]) });
    return true;
  }
  return false;
}
const SANTA_PENALTY = 500;
const SANTA_QUIPS = ['NAUGHTY!', "YOU'RE GETTING COAL!", 'NOT MY ROSY CHEEKS!', 'HO HO NO!', 'NAUGHTY LIST FOR YOU!'];
let santaBag = [], naughtyFlash = 0, santaHits = 0;
/* help desk bell: first ring summons Mark A., later rings get a note instead */
let bellStage = 0, deskNote = null;
const DESK_SPOT = SPOTS.find(sp => sp.kind === 'desk');
function bellEasterEgg() {
  const busy = deskNote || actives.some(a => a.spot === DESK_SPOT && a.phase !== 'gone');
  if (busy) return; // someone's already at the desk: the ding does nothing
  if (bellStage === 0) {
    bellStage = 1;
    for (const a of actives) if (a.who === 0 && a.phase !== 'hit') a.phase = 'duck2'; // only one Mark A.
    const a = { spot: DESK_SPOT, bug: false, who: 0, phase: 'rise', t: 0, vis: 0, max: 27, upTime: 1900, splat: null };
    actives.push(a);
    bubbles.push({ str: 'YOU RANG?', side: 'right', x: DESK_SPOT.cx + 14, y: DESK_SPOT.top + 2 - 27 + 1, t: -150, life: 1900 });
  } else {
    deskNote = { t: 0 };
  }
}
function drawDeskNote(g) {
  if (!deskNote) return;
  const t = deskNote.t, str = "I'M NOT FALLING FOR THAT AGAIN.";
  const rise = Math.min(1, t / 220), fall = Math.max(0, Math.min(1, (t - 2000) / 220));
  const w = smallImg(str, C.outline).width + 8, h = 11;
  const x = Math.round(160 - w / 2), y = Math.round(DESK_SPOT.top - (h + 4) * (rise - fall));
  g.save(); g.beginPath(); g.rect(0, 0, W, DESK_SPOT.top); g.clip();
  R(g, x, y, w, h, C.outline); R(g, x + 1, y + 1, w - 2, h - 2, '#ffffff');
  small(g, str, x + 4, y + 3, C.outline);
  g.restore();
}
function nextSantaQuip() { if (!santaBag.length) santaBag = SANTA_QUIPS.slice().sort(() => Math.random() - 0.5); return santaBag.pop(); }
function hitActor(a, x, y, bx, auto) {
  a.phase = 'hit'; a.t = 0;
  if (a.blower) {
    activateBlower(a.spot.cx, bx.top - 6);
    a.splat = makeSplat(3); a.splatAt = [10, 9];
    burst(x, y, 12); return;
  }
  if (a.santa) {
    const s = a.spot;
    score = Math.max(0, score - SANTA_PENALTY); combo = 0; mult = 1; santaHits++;
    a.splat = makeSplat(3); a.splatAt = [11, 8];
    bubbles.push({ str: nextSantaQuip(), side: s.cx < 160 ? 'right' : 'left', x: s.cx < 160 ? s.cx + 14 : s.cx - 14, y: bx.top + 1, t: 0 });
    const right = s.cx >= 160;
    floaters.push({ str: '-' + SANTA_PENALTY, x: right ? s.cx + 14 : s.cx - 14, y: bx.top + 9, t: 0, col: C.lred, small: false, align: right ? 'left' : 'right' });
    burst(x, y, 10); SFX.splat(); SFX.naughty(); shake = 220; naughtyFlash = 260;
    return;
  }
  if (!auto) hits++;
  combo++;
  const newMult = Math.min(5, 1 + Math.floor(combo / 3));
  if (newMult > mult) { SFX.combo(); floaters.push({ str: 'COMBO X' + newMult, x: 160, y: 30, t: 0, col: C.yellow, small: false, center: true }); }
  mult = newMult;
  const flurry = timeLeft <= 10000;
  const pts = (a.bug ? 250 : 100) * mult * (flurry ? 2 : 1);
  score += pts;
  const s = a.spot;
  if (a.bug) {
    bugs++; SFX.bug();
    floaters.push({ str: 'BUG SQUASHED!', x: s.cx, y: bx.top - 4, t: 0, col: C.green, small: true, center: true });
    a.splat = makeSplat(4); a.splatAt = [6, 5];
  } else {
    TEAM[a.who].hits++;
    a.splat = makeSplat(3); a.splatAt = [11 + Math.round(rand(-1, 1)), 8 + Math.round(rand(-1, 1))];
    bubbles.push({ str: nextQuip(TEAM[a.who].name), side: s.cx < 160 ? 'right' : 'left', x: s.cx < 160 ? s.cx + 14 : s.cx - 14, y: bx.top + 1, t: 0 });
    SFX.hit();
  }
  const right = a.bug || s.cx >= 160;
  floaters.push({ str: '+' + pts, x: right ? s.cx + (a.bug ? 9 : 14) : s.cx - 14, y: bx.top + (a.bug ? 2 : 9), t: 0, col: C.yellow, small: false, align: right ? 'left' : 'right' });
  burst(x, y, 10); SFX.splat(); shake = 90;
}

function update(dt) {
  T += dt;
  updateTransition(dt);
  if (!TR) tickHowto(dt);
  if (state === 'play' && (paused || howto)) return;
  if (state === 'play' && TR && !TR.switched) return;
  for (const f of flakes) { f.y += f.s * dt; f.x += Math.sin((T / 900) + f.p) * 0.01 * dt; if (f.y > H) { f.y = -2; f.x = Math.random() * W; } if (f.x < 0) f.x += W; if (f.x > W) f.x -= W; }
  if (state === 'over') overT += dt;
  if (state === 'title') { updateProps(CP, dt); for (const i in coverHits) { const h = coverHits[i]; if (h && (h.t -= dt) <= 0) coverHits[i] = null; } }
  if (state !== 'play' && state !== 'over' && state !== 'title') return;

  if (state === 'play') {
    if (ready > 0) {
      const before = ready; ready -= dt;
      const nb = Math.ceil((before - GO_MS) / 1000), na = Math.ceil((ready - GO_MS) / 1000);
      if (before > GO_MS && ready <= GO_MS) SFX.go();
      else if (na !== nb && na >= 1) SFX.count();
    }
    else {
      timeLeft -= dt; elapsed += dt;
      if (timeLeft <= 10000 && timeLeft + dt > 10000) flurryT = 2200;
      const sec = Math.ceil(timeLeft / 1000);
      if (sec <= 5 && sec < lastTick && sec > 0) { SFX.tick(); }
      lastTick = sec;
      if (timeLeft <= 0) { timeLeft = 0; transitionTo(endGame); return; }
      spawnT -= dt; if (spawnT <= 0) spawn();
      if (blowerT > 0) {
        blowerT -= dt; blowerFire -= dt;
        if (blowerFire <= 0) {
          blowerFire = 150;
          const tx = Math.max(2, Math.min(W - 2, mouse.x + rand(-2, 2))), ty = Math.max(16, Math.min(H - 4, mouse.y + rand(-2, 2)));
          const d = Math.hypot(tx - ORIGIN.x, ty - ORIGIN.y);
          balls.push({ x0: ORIGIN.x, y0: ORIGIN.y, x1: tx, y1: ty, t: 0, dur: 130 + d * 0.2, arc: 6 + d * 0.08, auto: true });
          SFX.blow();
        }
      }
    }
    if (flurryT > 0) flurryT -= dt;
    updateProps(GP, dt);
    if (gift.wob > 0) gift.wob -= dt;
    if (gift.state === 'open' && ready <= 0) {
      if (!gift.landed) {
        gift.vy += 0.0006 * dt; gift.x += gift.vx * dt; gift.y += gift.vy * dt;
        if (gift.y >= GIFT_LAND_Y && gift.vy > 0) {
          gift.y = GIFT_LAND_Y; gift.bounces++; SFX.plop();
          if (gift.bounces >= 3) { gift.landed = true; gift.vy = 0; } else { gift.vy = -gift.vy * 0.42; gift.vx *= 0.6; }
        }
      }
      gift.t -= dt; if (gift.t <= 0) { gift.state = 'gone'; SFX.blipOut(); }
    }
    for (const a of actives) {
      a.t += dt;
      if (a.phase === 'rise') { a.vis = Math.min(a.max, a.vis + dt * (blowerT > 0 ? 0.36 : 0.2)); if (a.vis >= a.max) { a.phase = 'up'; a.t = 0; } }
      else if (a.phase === 'up') { if (a.t >= a.upTime) a.phase = 'duck'; }
      else if (a.phase === 'hit') { if (a.t >= (a.bug ? 350 : 650)) { a.phase = 'duck2'; } }
      else if (a.phase === 'duck' || a.phase === 'duck2') { a.vis -= dt * (a.phase === 'duck2' ? 0.25 : blowerT > 0 ? 0.27 : 0.15); if (a.vis <= 0) a.phase = 'gone'; }
    }
    actives = actives.filter(a => a.phase !== 'gone');
  }
  for (const b of balls) { b.t += dt; if (b.t >= b.dur) { b.done = true; if (b.land) b.land(b); else resolve(b); } }
  balls = balls.filter(b => !b.done);
  for (const p of parts) { p.t += dt; p.vy += 0.0004 * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
  parts = parts.filter(p => p.t < p.life);
  for (const f of floaters) f.t += dt; floaters = floaters.filter(f => f.t < 900);
  for (const b of bubbles) b.t += dt; bubbles = bubbles.filter(b => b.t < (b.life || 1150));
  if (deskNote && (deskNote.t += dt) > 2250) deskNote = null;
  for (const d of decals) d.t += dt; decals = decals.filter(d => d.t < 1600);
  if (shake > 0) shake -= dt;
  if (naughtyFlash > 0) naughtyFlash -= dt;
}

/* ---------- drawing ---------- */
const flakes = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: rand(0.008, 0.022), p: Math.random() * 6, c: Math.random() < 0.3 ? '#8fa6d9' : '#ffffff' }));

function drawGarland(g) {
  for (let x = 0; x < W; x++) { const y = 14 + Math.round(1.5 * Math.sin(x * Math.PI * 2 / 48)); R(g, x, y, 1, 1, C.gar1); R(g, x, y + 1, 1, 1, C.gar2); }
  drawLights(g, Math.floor(T / 450));
}
function drawLights(g, shift) {
  for (let x = 8, i = 0; x < W; x += 16, i++) {
    const y = 14 + Math.round(1.5 * Math.sin(x * Math.PI * 2 / 48)) + 2;
    R(g, x, y, 1, 1, C.outline);
    R(g, x - 1, y + 1, 3, 3, LIGHTS[(i + shift) % 4]);
  }
}
function drawLEDs(g) {
  const k = Math.floor(T / 180);
  for (const s of SPOTS) if (s.kind === 'rack') {
    const x = s.cx - RACK_W / 2;
    let u = 0;
    for (let yy = RACK_TOP + 4; yy < RACK_TOP + RACK_H - 4; yy += 5, u++) {
      const h1 = (u * 7 + s.cx + k * 3) % 11, h2 = (u * 5 + s.cx * 3 + k) % 13;
      R(g, x + 5, yy + 2, 1, 1, h1 < 7 ? C.green : '#164d2e');
      R(g, x + 7, yy + 2, 1, 1, h2 < 4 ? C.yellow : h2 < 9 ? C.blue : '#1d2b55');
    }
  }
}
function drawActor(g, a) {
  const s = a.spot, bx = actorBox(a);
  g.save();
  g.beginPath(); if (a.blower) g.rect(s.cx - 30, 0, 60, s.top + 1); else g.rect(s.cx - 16, 0, 32, s.top + 1); g.clip();
  let x = bx.left, y = bx.top;
  if (a.phase === 'hit' && a.t < 220) x += (Math.floor(a.t / 40) % 2 ? 1 : -1);
  if (a.blower) {
    if (a.phase !== 'hit') drawBlowerGlow(g, x, y);
    g.drawImage(BLOWER_IMG, x, y);
    if (a.phase !== 'hit') drawBlowerSparks(g, x, y);
  } else if (a.santa) {
    g.drawImage(SANTA_IMG, x, y);
  } else if (a.bug) {
    if (a.phase === 'hit' || a.phase === 'duck2') { g.drawImage(BUG_IMG, 0, 0, 13, 12, x, y + 4, 13, 8); }
    else g.drawImage(BUG_IMG, x, y);
  } else {
    g.drawImage(TEAM[a.who].img, x, y);
  }
  if (a.splat) { const [sx, sy] = a.splatAt; for (const [dx, dy, c] of a.splat) R(g, x + sx + dx, y + sy + dy, 1, 1, c); }
  g.restore();
}
function drawBubble(g, b) {
  if (b.t < 0) return;
  const w = smallImg(b.str, C.outline).width + 6, h = 9;
  let x = b.side === 'right' ? b.x : b.x - w;
  x = Math.max(2, Math.min(W - w - 2, x));
  const y = Math.round(b.y - Math.min(2, b.t / 60));
  R(g, x, y, w, h, C.outline); R(g, x + 1, y + 1, w - 2, h - 2, '#ffffff');
  if (b.side === 'right') { R(g, x - 2, y + 3, 2, 3, C.outline); R(g, x - 1, y + 4, 2, 1, '#ffffff'); }
  else { R(g, x + w, y + 3, 2, 3, C.outline); R(g, x + w - 1, y + 4, 2, 1, '#ffffff'); }
  small(g, b.str, x + 3, y + 2, C.outline);
}
function drawBall(g, b) {
  const u = Math.min(1, b.t / b.dur);
  const x = Math.round(lerp(b.x0, b.x1, u)), y = Math.round(lerp(b.y0, b.y1, u) - Math.sin(Math.PI * u) * b.arc);
  const r = Math.max(1, Math.round(lerp(4, 1.4, u)));
  disc(g, x, y, r + 1, C.outline); disc(g, x, y, r, '#ffffff');
  if (r >= 2) R(g, x + r - 1, y + r - 1, 1, 1, C.snow3);
}
function drawHUD(g) {
  const sw = big(g, 'SCORE ' + score.toLocaleString('en-US'), 4, 3, '#ffffff');
  if (mult > 1) big(g, 'X' + mult, 4 + sw + 6, 3, C.yellow);
  const sec = Math.ceil(timeLeft / 1000);
  const tcol = timeLeft <= 10000 ? (Math.floor(T / 250) % 2 ? C.lred : '#ffffff') : '#ffffff';
  big(g, '0:' + String(Math.min(60, sec)).padStart(2, '0'), 160, 3, tcol, 8, 'center');
  big(g, 'BEST ' + best.toLocaleString('en-US'), W - 32, 3, C.green, 8, 'right');
  R(g, W - 27, 3, 2, 8, '#ffffff'); R(g, W - 23, 3, 2, 8, '#ffffff');
}
function drawSpeaker(g) {
  const x = W - 13, y = 3;
  const col = '#ffffff';
  R(g, x, y + 2, 2, 4, col); R(g, x + 2, y + 1, 1, 6, col); R(g, x + 3, y, 1, 8, col);
  if (muted) { for (let i = 0; i < 4; i++) { R(g, x + 5 + i, y + 2 + i, 1, 1, C.lred); R(g, x + 8 - i, y + 2 + i, 1, 1, C.lred); } }
  else { R(g, x + 5, y + 3, 1, 2, col); R(g, x + 7, y + 1, 1, 6, col); R(g, x + 6, y + 2, 1, 1, col); R(g, x + 6, y + 5, 1, 1, col); }
}
function drawReticle(g) {
  if (!mouse.on) return;
  const x = Math.round(mouse.x), y = Math.round(mouse.y);
  const pts = [[0,-4],[0,-3],[0,-2],[0,2],[0,3],[0,4],[-4,0],[-3,0],[-2,0],[2,0],[3,0],[4,0]];
  for (const [dx, dy] of pts) { R(g, x + dx - 1, y + dy - 1, 3, 3, C.outline); }
  for (const [dx, dy] of pts) R(g, x + dx, y + dy, 1, 1, '#ffffff');
  R(g, x, y, 1, 1, C.lred);
}
function drawScene(g) {
  g.drawImage(LB, 0, 0);
  drawWreath(g);
  drawGarland(g);
  if (state === 'play') for (const a of actives) if (a.spot.kind === 'rack') drawActor(g, a);
  g.drawImage(LR, 0, 0); drawLEDs(g);
  if (state === 'play') for (const a of actives) if (a.spot.kind !== 'rack') drawActor(g, a);
  if (state === 'play') drawDeskNote(g);
  g.drawImage(LF, 0, 0);
  drawFrontProps(g, GP);
  g.drawImage(LS, 0, 0);
  drawHat(g, GP);
  if (state === 'play') drawGiftBlower(g);
}
function drawFlakes(g) { for (const f of flakes) R(g, f.x, f.y, 1, 1, f.c); }
function dim(g, a) { g.globalAlpha = a; R(g, 0, 0, W, H, C.bg); g.globalAlpha = 1; }

function drawTitle(g) {
  g.drawImage(COVER, 0, 0);
  drawLights(g, Math.floor(T / 450));
  drawFrontProps(g, CP); drawHat(g, CP);
  drawCoverTeam(g, true);
  drawFlakes(g);
  const f = Math.max(0, Math.min(1, (T - titleFadeStart) / 350));
  if (f < 1) { g.globalAlpha = 1 - f; drawPlayButton(g, false); }
  g.globalAlpha = f;
  const b = START_BTN, hov = f >= 1 && mouse.on && inRect(mouse.x, mouse.y, b);
  if (hov) frameHover = b;
  R(g, b.x + 2, b.y + 3, b.w, b.h, 'rgba(0,0,0,0.45)');
  R(g, b.x - 1, b.y - 1, b.w + 2, b.h + 2, '#ffffff');
  R(g, b.x, b.y, b.w, b.h, C.outline);
  R(g, b.x + 1, b.y + 1, b.w - 2, b.h - 2, hov ? '#ff4d5e' : C.red);
  R(g, b.x + 1, b.y + b.h - 3, b.w - 2, 2, hov ? '#c42536' : '#9e1c2b');
  big(g, 'START', W / 2, b.y + 3, '#ffffff', 16, 'center');
  drawButton(g, BTN_HOWTO_TITLE, 'HOW TO PLAY', C.harbor, '#2fa3e3', C.harborD);
  g.globalAlpha = 1;
}
const BTN = { x: 62, y: 157, w: 104, h: 13 };
const BTN_HOME_OVER = { x: 174, y: 157, w: 84, h: 13 };
const BTN_RESUME = { x: 106, y: 74, w: 108, h: 14 };
const BTN_HOWTO_PAUSE = { x: 106, y: 93, w: 108, h: 14 };
const BTN_HOME_PAUSE = { x: 106, y: 112, w: 108, h: 14 };
const BTN_HOWTO_OK = { x: 110, y: 148, w: 100, h: 14 };
const BTN_HOWTO_BACK = { x: 64, y: 148, w: 64, h: 14 };
const BTN_HOWTO_PLAY = { x: 136, y: 148, w: 120, h: 14 };
const inRect = (x, y, b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h;
let frameHover = null, lastHover = null;
function drawButton(g, b, label, base, light, dark) {
  const hov = mouse.on && inRect(mouse.x, mouse.y, b);
  if (hov) frameHover = b;
  R(g, b.x, b.y, b.w, b.h, C.outline);
  R(g, b.x + 1, b.y + 1, b.w - 2, b.h - 2, hov ? light : base);
  R(g, b.x + 1, b.y + b.h - 2, b.w - 2, 1, dark);
  big(g, label, b.x + b.w / 2, b.y + Math.floor((b.h - 8) / 2), '#ffffff', 8, 'center');
}
function drawOver(g) {
  drawScene(g); dim(g, 0.88); drawGarland(g); drawFlakes(g);
  big(g, "TIME'S UP!", W / 2, 21, '#ffffff', 16, 'center', C.red);
  big(g, 'SCORE ' + score.toLocaleString('en-US'), W / 2, 41, C.yellow, 8, 'center');
  small(g, newBest ? 'NEW BEST SCORE!' : 'BEST ' + best.toLocaleString('en-US'), W / 2, 51, newBest && Math.floor(T / 300) % 2 ? '#ffffff' : C.green, 'center');
  small(g, 'RANK: ' + rankFor(score), W / 2, 58, '#ffffff', 'center');
  const acc = throws ? Math.round(hits / throws * 100) : 0;
  small(g, 'ACCURACY ' + acc + '%   BUGS SQUASHED ' + bugs, W / 2, 65, C.snow3, 'center');
  const maxHits = Math.max(...TEAM.map(t => t.hits));
  const row2 = TEAM.slice(6);
  if (santaHits > 0) row2.push({ name: 'SANTA', img: SANTA_IMG, hits: santaHits, santa: true });
  const rows = [TEAM.slice(0, 6), row2];
  rows.forEach((row, r) => {
    const cw = 48, x0 = Math.round((W - row.length * cw) / 2), y = 75 + r * 37;
    row.forEach((t, i) => {
      const cx = x0 + i * cw + cw / 2;
      const top = !t.santa && t.hits > 0 && t.hits === maxHits;
      const frame = t.santa ? C.red : top ? C.yellow : null;
      if (frame) { R(g, cx - 14, y - 2, 28, 25, frame); R(g, cx - 13, y - 1, 26, 23, C.bg); }
      g.drawImage(t.img, 0, 0, SW, 22, cx - 11, y, SW, 22);
      const tc = t.santa ? C.lred : top ? C.yellow : null;
      small(g, t.name, cx, y + 24, tc || '#ffffff', 'center');
      small(g, t.hits === 1 ? '1 HIT' : t.hits + ' HITS', cx, y + 30, tc || C.snow3, 'center');
    });
  });
  if (maxHits > 0) small(g, 'GOLD FRAME = MOST SNOWBALLED', W / 2, 150, C.yellow, 'center');
  drawButton(g, BTN, 'PLAY AGAIN', C.red, '#ff4d5e', '#9e1c2b');
  drawButton(g, BTN_HOME_OVER, 'HOME', C.harbor, '#2fa3e3', C.harborD);
  small(g, 'MERRY CHRISTMAS FROM YOUR GCLS IT UNIT', W / 2, 173, C.green, 'center');
}
function drawPlay(g) {
  g.save();
  if (shake > 0) g.translate(Math.round(rand(-1, 1)), Math.round(rand(-1, 1)));
  drawScene(g);
  for (const d of decals) { if (d.t > 1200 && Math.floor(d.t / 80) % 2) continue; for (const [dx, dy, c] of d.pts) R(g, d.x + dx, d.y + dy, 1, 1, c); }
  for (const p of parts) R(g, p.x, p.y, 1, 1, p.col);
  for (const b of balls) drawBall(g, b);
  for (const b of bubbles) drawBubble(g, b);
  for (const f of floaters) {
    const y = Math.round(f.y - f.t / 90);
    const al = f.align || (f.center ? 'center' : 'left');
    if (f.small) small(g, f.str, f.x, y, f.col, al);
    else {
      const w = bigImg(f.str, f.col, 8).width;
      let x = f.x; if (al === 'right') x = Math.max(w + 2, x); else if (al === 'left') x = Math.min(W - w - 2, x);
      big(g, f.str, x, y, f.col, 8, al, C.outline);
    }
  }
  drawFlakes(g);
  g.restore();
  if (naughtyFlash > 0) { g.globalAlpha = 0.28 * naughtyFlash / 260; R(g, 0, 0, W, H, C.red); g.globalAlpha = 1; }
  drawHUD(g);
  if (ready > 0) {
    if (ready > GO_MS) {
      const n = String(Math.ceil((ready - GO_MS) / 1000));
      const wt = bigImg(n, '#ffffff', 32), rd = bigImg(n, C.red, 32), dk = bigImg(n, C.outline, 32);
      const x = Math.round(W / 2 - wt.width / 2), y = 82;
      for (let dx = -3; dx <= 3; dx++) for (let dy = -3; dy <= 5; dy++) g.drawImage(dk, x + dx, y + dy);
      for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 3; dy++) g.drawImage(rd, x + dx, y + dy);
      g.drawImage(wt, x, y);
    }
    else big(g, 'THROW!', W / 2, 90, C.yellow, 16, 'center', C.red);
  }
  if (blowerT > 0 && !paused) {
    R(g, 106, 24, 108, 12, C.outline);
    small(g, 'SNOW BLOWER', 110, 27, '#ffffff');
    R(g, 158, 27, 52, 5, '#1d2b55');
    const bw = Math.ceil(52 * blowerT / BLOWER_MS);
    R(g, 158, 27, bw, 5, blowerT < 1200 && Math.floor(T / 120) % 2 ? '#ffffff' : C.blue);
  }
  if (paused) {
    frameHover = null;
    dim(g, 0.8);
    big(g, 'PAUSED', W / 2, 48, '#ffffff', 16, 'center', C.red);
    drawButton(g, BTN_RESUME, 'RESUME', C.red, '#ff4d5e', '#9e1c2b');
    drawButton(g, BTN_HOWTO_PAUSE, 'HOW TO PLAY', C.harbor, '#2fa3e3', C.harborD);
    drawButton(g, BTN_HOME_PAUSE, 'QUIT', C.harbor, '#2fa3e3', C.harborD);
    small(g, 'P OR ESC TO RESUME', W / 2, 133, C.snow3, 'center');
    small(g, 'QUIT ENDS THIS ROUND', W / 2, 141, C.snow3, 'center');
    return;
  }
  if (flurryT > 0 && Math.floor(flurryT / 200) % 2 === 0) {
    R(g, 54, 25, 212, 13, C.outline);
    big(g, 'FINAL FLURRY! 2X POINTS', W / 2, 28, C.yellow, 8, 'center');
  }
}
function draw() {
  ctx.imageSmoothingEnabled = false;
  frameHover = null;
  if (state === 'loading') { R(ctx, 0, 0, W, H, C.bg); return; }
  if (state === 'splash') drawSplash(ctx);
  else if (state === 'title') drawTitle(ctx);
  else if (state === 'play') drawPlay(ctx);
  else drawOver(ctx);
  if (howto) drawHowto(ctx);
  if (state === 'title') drawThrowFx(ctx);
  if (TR) frameHover = null;
  if (frameHover !== lastHover) { if (frameHover) SFX.hover(); lastHover = frameHover; }
  drawSpeaker(ctx);
  drawTransition(ctx);
  drawReticle(ctx);
}


/* ---------- cover page (shown first, so the title screen can have music) ---------- */
let COVER = null;
function buildCover() {
  const [c, g] = mk(W, H);
  R(g, 0, 0, W, H, C.bg);
  // night sky bands
  R(g, 0, 70, W, 30, '#111c38'); R(g, 0, 100, W, 50, '#13203f');
  for (let x = 0; x < W; x += 2) { R(g, x, 69 + (x % 4 === 0 ? 0 : 1), 1, 1, '#111c38'); R(g, x + 1, 99 + (x % 4 === 0 ? 0 : 1), 1, 1, '#13203f'); }
  // stars
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 60; i++) R(g, Math.floor(rnd() * W), 24 + Math.floor(rnd() * 90), 1, 1, rnd() < 0.3 ? '#ffffff' : '#6f82b8');
  // moon
  disc(g, 290, 42, 10, '#f3f3f4'); disc(g, 295, 38, 8, C.bg); R(g, 284, 44, 2, 2, '#d9dbe3'); R(g, 287, 49, 1, 1, '#d9dbe3');
  // distant snowy hills
  for (let x = 0; x < W; x++) {
    const h1 = 120 + Math.round(8 * Math.sin(x / 34) + 4 * Math.sin(x / 13 + 1));
    R(g, x, h1, 1, H - h1, '#2a3a6b'); R(g, x, h1, 1, 1, '#3c4f86');
  }
  // big pixel snowflakes
  const flake = (x, y, col) => { R(g, x, y - 3, 1, 7, col); R(g, x - 3, y, 7, 1, col); R(g, x - 2, y - 2, 1, 1, col); R(g, x + 2, y - 2, 1, 1, col); R(g, x - 2, y + 2, 1, 1, col); R(g, x + 2, y + 2, 1, 1, col); };
  [[26, 42], [58, 78], [262, 80], [36, 108], [230, 30], [96, 34], [306, 104], [70, 52]].forEach(([x, y], i) => flake(x, y, i % 2 ? '#8fa6d9' : '#ffffff'));
  // garland (static lights)
  for (let x = 0; x < W; x++) { const y = 14 + Math.round(1.5 * Math.sin(x * Math.PI * 2 / 48)); R(g, x, y, 1, 1, C.gar1); R(g, x, y + 1, 1, 1, C.gar2); }
  // title logo
  const logo = (str, y) => {
    const o = bigImg(str, C.red, 20), dk = bigImg(str, '#7a1020', 20), wt = bigImg(str, '#ffffff', 20);
    const x = Math.round(W / 2 - wt.width / 2);
    for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 4; dy++) g.drawImage(dy > 2 ? dk : o, x + dx, y + dy);
    g.drawImage(wt, x, y);
    // snow caps on the letters
    const d = wt.getContext('2d').getImageData(0, 0, wt.width, wt.height).data;
    for (let i = 0; i < wt.width; i++) {
      let top = -1; for (let j = 0; j < 6; j++) if (d[(j * wt.width + i) * 4 + 3]) { top = j; break; }
      if (top < 0) continue;
      const hgt = 2 + ((i * 7 + y) % 3 === 0 ? 1 : 0);
      R(g, x + i, y + top - 2 - hgt + 2, 1, hgt, C.snow);
      R(g, x + i, y + top - 2 - hgt + 1, 1, 1, C.outline);
    }
  };
  logo('SNOWBALL', 25); logo('SHOWDOWN', 50);
  // snow bank
  for (let x = 0; x < W; x++) {
    const top = 144 + Math.round(2 * Math.sin(x / 11) + 1.5 * Math.sin(x / 4.3));
    R(g, x, top, 1, H - top, C.snow); R(g, x, top + 2 + ((x * 7) % 4), 1, 1, C.snow2);
  }
  // side scenery
  // footer
  small(g, 'MERRY CHRISTMAS FROM YOUR GCLS IT UNIT', W / 2, 170, C.red, 'center');
  COVER = c;
}
const coverHits = [];
// who stands where on the cover/start screen
const COVER_ORDER = [0, 1, 9, 3, 4, 6, 8, 7, 5, 2, 10];
function coverTeamPos() {
  const gap = 26, out = [];
  const rows = [{ n: 6, y: 118, off: 0, alt: 0 }, { n: 5, y: 134, off: 6, alt: 1 }];
  for (const row of rows) {
    const x0 = Math.round(W / 2 - ((row.n - 1) * gap + SW) / 2);
    for (let i = 0; i < row.n; i++) out.push({ idx: COVER_ORDER[row.off + i], slot: row.off + i, x: x0 + i * gap, y: row.y, alt: (i + row.alt) % 2 });
  }
  return out;
}
function drawCoverTeam(g, anim) {
  const ball = (x, y) => { disc(g, x, y, 3, C.outline); disc(g, x, y, 2, '#ffffff'); R(g, x + 1, y + 1, 1, 1, C.snow3); };
  for (const p of coverTeamPos()) {
    let hop = 0;
    if (anim) { const wave = Math.sin(T / 260 - p.slot * 0.55); hop = wave > 0.75 ? -2 : wave > 0.5 ? -1 : 0; }
    const h = anim ? coverHits[p.idx] : null;
    const x = p.x + (h && h.t > 1280 ? (Math.floor(h.t / 40) % 2 ? 1 : -1) : 0), y = p.y + (h ? 0 : hop);
    g.drawImage(TEAM[p.idx].img, x, y);
    if (h && !(h.t < 300 && Math.floor(h.t / 60) % 2)) for (const [dx, dy, c] of h.splat) R(g, x + 11 + dx, y + 8 + dy, 1, 1, c);
    ball(p.alt ? x + 2 : x + 20, y + 16);
  }
}
function hitCoverTeam(x, y) {
  const list = coverTeamPos().reverse(); // front row first
  for (const p of list) {
    if (x >= p.x && x <= p.x + SW && y >= p.y && y <= p.y + SH) {
      coverHits[p.idx] = { t: 1500, splat: makeSplat(3) };
      SFX.hit(); return true;
    }
  }
  return false;
}
const PLAY_BTN = { x: 160, y: 95, r: 20 };
const START_BTN = { x: 110, y: 78, w: 100, h: 21 };
const BTN_HOWTO_TITLE = { x: 110, y: 103, w: 100, h: 12 };
function drawSplash(g) {
  g.drawImage(COVER, 0, 0);
  drawLights(g, 0);
  drawFrontProps(g, CP); drawHat(g, CP);
  drawCoverTeam(g, false);
  drawPlayButton(g, true);
}
function drawPlayButton(g, interactive) {
  const { x: cx, y: cy, r } = PLAY_BTN;
  disc(g, cx + 2, cy + 3, r + 2, 'rgba(0,0,0,0.45)');
  disc(g, cx, cy, r + 2, C.outline);
  disc(g, cx, cy, r + 1, '#ffffff');
  const hov = interactive && mouse.on && Math.hypot(mouse.x - cx, mouse.y - cy) <= r + 2;
  if (hov) frameHover = PLAY_BTN;
  disc(g, cx, cy, r - 1, hov ? '#ff4d5e' : C.red);
  g.save(); g.beginPath(); g.arc(cx, cy, r - 1, 0, Math.PI * 2); g.clip();
  R(g, cx - r, cy + Math.round(r * 0.55), r * 2, r, hov ? '#c42536' : '#9e1c2b');
  g.restore();
  R(g, cx - Math.round(r * 0.55), cy - Math.round(r * 0.6), 4, 2, '#ff8a95');
  R(g, cx - Math.round(r * 0.65), cy - Math.round(r * 0.45), 2, 3, '#ff8a95');
  const th = Math.round(r * 0.95), tw = Math.round(th * 0.85), tx = cx - Math.round(tw * 0.38), ty = cy - Math.round(th / 2);
  for (let i = 0; i < th; i++) { const w = Math.round(tw * (1 - Math.abs(i - (th - 1) / 2) / ((th - 1) / 2))); if (w > 0) R(g, tx - 1, ty + i, w + 2, 1, C.outline); }
  for (let i = 1; i < th - 1; i++) { const w = Math.round(tw * (1 - Math.abs(i - (th - 1) / 2) / ((th - 1) / 2))) - 1; if (w > 0) R(g, tx, ty + i, w, 1, '#ffffff'); }
}
/* ---------- how-to-play: three rule cards that pop in side by side ---------- */
let howto = null; // { from: 'title' | 'pause', t }
let HOWTO_CARDS = null;
const CARD_W = 80, CARD_H = 96, CARD_GAP = 12, CARD_Y = 42, CARD_STAGGER = 160, CARD_POP = 220;
function openHowto(from) { howto = { from, t: 0 }; }
function howtoReady() { return howto && howto.t > CARD_STAGGER * 2 + CARD_POP; }
function closeHowto() { howto = null; }
function howtoLetsPlay() { howto = null; SFX.start(); transitionTo(startGame, 1100); }
function buildHowtoCards() {
  const make = (heading, lines, icon) => {
    const [c, g] = mk(CARD_W, CARD_H);
    R(g, 0, 0, CARD_W, CARD_H, C.outline);
    R(g, 1, 1, CARD_W - 2, CARD_H - 2, C.red);
    R(g, 3, 3, CARD_W - 6, CARD_H - 6, C.outline);
    R(g, 4, 4, CARD_W - 8, CARD_H - 8, C.bg);
    R(g, 4, 4, CARD_W - 8, 3, C.gar1); R(g, 4, 6, CARD_W - 8, 1, C.gar2);
    for (let x = 7, i = 0; x < CARD_W - 6; x += 8, i++) R(g, x, 8, 2, 2, LIGHTS[i % 4]);
    icon(g, CARD_W / 2, 30);
    big(g, heading, CARD_W / 2, 52, C.yellow, 8, 'center', C.outline);
    lines.forEach((l, i) => small(g, l, CARD_W / 2, 66 + i * 8, '#ffffff', 'center'));
    return c;
  };
  const splat = makeSplat(3);
  HOWTO_CARDS = [
    make('THROW', ['CLICK OR TAP', 'TO THROW A', 'SNOWBALL.'], (g, cx, cy) => {
      for (let i = 0; i < 4; i++) R(g, cx - 22 + i * 4, cy + 6 - i * 2, 3, 1, C.snow3);
      R(g, cx - 18, cy + 2, 8, 1, C.snow2); R(g, cx - 16, cy - 2, 6, 1, C.snow3);
      disc(g, cx + 2, cy, 9, C.outline); disc(g, cx + 2, cy, 8, '#ffffff');
      R(g, cx + 5, cy + 4, 2, 2, C.snow3); R(g, cx + 7, cy + 1, 1, 2, C.snow3); R(g, cx - 2, cy - 4, 2, 1, '#ffffff');
    }),
    make('HIT', ['PELT THE IT', 'TEAM BEFORE', 'THEY DUCK.'], (g, cx, cy) => {
      const x = cx - 11, y = cy - 14;
      g.drawImage(TEAM[5].img, 0, 0, SW, 24, x, y, SW, 24);
      for (const [dx, dy, col] of splat) R(g, x + 11 + dx, y + 8 + dy, 1, 1, col);
      R(g, cx - 16, cy + 10, 32, 2, C.snow); R(g, cx - 16, cy + 12, 32, 1, C.snow3);
    }),
    make('HURRY', ['SCORE ALL YOU', 'CAN IN', '60 SECONDS!'], (g, cx, cy) => {
      R(g, cx - 3, cy - 16, 6, 3, C.outline); R(g, cx - 2, cy - 15, 4, 2, C.snow3);
      disc(g, cx, cy, 12, C.outline); disc(g, cx, cy, 11, C.red); disc(g, cx, cy, 9, '#ffffff');
      for (const [dx, dy] of [[0, -8], [8, 0], [0, 7], [-8, 0]]) R(g, cx + dx, cy + dy, 1, 1, C.outline);
      R(g, cx, cy - 6, 1, 7, C.outline); R(g, cx, cy, 5, 1, C.red);
      R(g, cx, cy, 1, 1, C.outline);
    })
  ];
}
function drawHowto(g) {
  frameHover = null;
  dim(g, 0.72);
  big(g, 'HOW TO PLAY', W / 2, 18, '#ffffff', 16, 'center', C.red);
  const x0 = Math.round((W - (3 * CARD_W + 2 * CARD_GAP)) / 2);
  HOWTO_CARDS.forEach((card, i) => {
    const u = (howto.t - i * CARD_STAGGER) / CARD_POP;
    if (u <= 0) return;
    let sc = 1;
    if (u < 1) { const k = 1.7, v = u - 1; sc = 0.4 + 0.6 * (1 + (k + 1) * v * v * v + k * v * v); }
    const w = Math.round(CARD_W * sc), h = Math.round(CARD_H * sc);
    const cx = x0 + i * (CARD_W + CARD_GAP) + CARD_W / 2, cy = CARD_Y + CARD_H / 2;
    const x = Math.round(cx - w / 2), y = Math.round(cy - h / 2);
    R(g, x + 3, y + 4, w, h, 'rgba(0,0,0,0.45)');
    g.drawImage(card, x, y, w, h);
  });
  if (!howtoReady()) return;
  if (howto.from === 'title') {
    drawButton(g, BTN_HOWTO_BACK, 'BACK', C.harbor, '#2fa3e3', C.harborD);
    drawButton(g, BTN_HOWTO_PLAY, "LET'S PLAY", C.red, '#ff4d5e', '#9e1c2b');
  } else drawButton(g, BTN_HOWTO_OK, 'GOT IT', C.red, '#ff4d5e', '#9e1c2b');
}
function tickHowto(dt) {
  if (!howto) return;
  const before = howto.t; howto.t += dt;
  for (let i = 0; i < 3; i++) { const at = i * CARD_STAGGER; if (before < at && howto.t >= at) SFX.pop(i); }
}
/* start screen: every click throws a snowball; buttons trigger when a snowball lands on them */
function titleThrow(x, y) {
  if (balls.length >= 4) return;
  const ox = 160, oy = 188, d = Math.hypot(x - ox, y - oy);
  balls.push({ x0: ox, y0: oy, x1: x, y1: y, t: 0, dur: 190 + d * 0.3, arc: 10 + d * 0.12, land: titleLand });
  SFX.toss();
}
function titleLand(b) {
  const x = Math.round(b.x1), y = Math.round(b.y1);
  decals.push({ x, y, t: 0, pts: makeSplat(2) });
  burst(x, y, 8); SFX.splat();
  if (state !== 'title' || TR) return;
  if (howto) {
    if (howto.from !== 'title' || !howtoReady()) return;
    if (inRect(x, y, BTN_HOWTO_BACK)) closeHowto();
    else if (inRect(x, y, BTN_HOWTO_PLAY)) howtoLetsPlay();
    return;
  }
  if (inRect(x, y, START_BTN)) { SFX.start(); transitionTo(startGame, 1100); }
  else if (inRect(x, y, BTN_HOWTO_TITLE)) openHowto('title');
  else if (!hitCoverTeam(x, y)) hitProp(CP, x, y);
}
function drawThrowFx(g) {
  for (const d of decals) { if (d.t > 1200 && Math.floor(d.t / 80) % 2) continue; for (const [dx, dy, c] of d.pts) R(g, d.x + dx, d.y + dy, 1, 1, c); }
  for (const p of parts) R(g, p.x, p.y, 1, 1, p.col);
  for (const b of balls) drawBall(g, b);
}
function leaveSplash() { resetProps(CP); coverHits.length = 0; state = 'title'; titleFadeStart = -9999; musicStart('title'); }
function setPaused(v) {
  paused = v;
  if (AC && AC.state === 'suspended') AC.resume();
  if (v) musicPause(); else musicResume();
}
function goHome() {
  paused = false; howto = null; musicHeld = null;
  decals = []; parts = []; floaters = []; bubbles = []; resetProps(CP); coverHits.length = 0; blowerT = 0;
  if (AC) AC.resume();
  actives = []; balls = [];
  state = 'title';
  musicStart('title');
}

/* ---------- input ---------- */
function toGame(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
function press(x, y) {
  if (x >= W - 16 && y <= 13) { toggleMute(); return; }
  if (TR) return;
  if (state === 'title') { titleThrow(x, y); return; }
  if (howto) {
    if (!howtoReady()) return;
    if (howto.from === 'title') {
      if (inRect(x, y, BTN_HOWTO_BACK)) closeHowto();
      else if (inRect(x, y, BTN_HOWTO_PLAY)) howtoLetsPlay();
    } else if (inRect(x, y, BTN_HOWTO_OK)) closeHowto();
    return;
  }
  if (state === 'splash') { leaveSplash(); return; }
  if (state === 'play') {
    if (paused) {
      if (inRect(x, y, BTN_RESUME)) setPaused(false);
      else if (inRect(x, y, BTN_HOWTO_PAUSE)) openHowto('pause');
      else if (inRect(x, y, BTN_HOME_PAUSE)) { paused = false; musicHeld = null; musicStop(); SFX.quit(); transitionTo(goHome); }
      return;
    }
    if (x >= W - 30 && x < W - 16 && y <= 13) { setPaused(true); return; }
    if (ready <= 0) throwBall(x, y);
    return;
  }
  if (state === 'over' && overT > 700) {
    if (inRect(x, y, BTN)) { SFX.start(); transitionTo(startGame); }
    else if (inRect(x, y, BTN_HOME_OVER)) transitionTo(goHome);
  }
}
cv.addEventListener('pointerdown', e => { e.preventDefault(); audio(); const p = toGame(e); mouse.x = p.x; mouse.y = p.y; mouse.on = e.pointerType === 'mouse'; press(p.x, p.y); });
cv.addEventListener('pointermove', e => { const p = toGame(e); mouse.x = p.x; mouse.y = p.y; mouse.on = e.pointerType === 'mouse'; });
cv.addEventListener('pointerleave', () => { mouse.on = false; });
cv.addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => {
  if (e.key === 'm' || e.key === 'M') { toggleMute(); return; }
  if (TR) return;
  if (howto) {
    if (howtoReady() && (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape')) {
      e.preventDefault(); audio();
      if (howto.from === 'title' && e.key !== 'Escape') howtoLetsPlay(); else closeHowto();
    }
    return;
  }
  if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
    if (state === 'play') { setPaused(!paused); return; }
    if (state === 'over' && overT > 700 && e.key === 'Escape') { transitionTo(goHome); return; }
  }
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault(); audio();
    if (state === 'play' && paused) { setPaused(false); return; }
    if (state === 'splash') leaveSplash();
    else if (state === 'title') { SFX.start(); transitionTo(startGame, 1100); }
    else if (state === 'over' && overT > 700) { SFX.start(); transitionTo(startGame); }
  }
});

/* ---------- boot ---------- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(50, now - last); last = now;
  if (!document.hidden && state !== 'loading') update(dt);
  draw();
  requestAnimationFrame(frame);
}
async function boot() {
  try {
    const ff = new FontFace('PS2P', 'url(data:font/woff2;base64,' + FONT_B64 + ')');
    await ff.load(); document.fonts.add(ff);
  } catch (e) { console.warn('font load failed', e); }
  await Promise.all(SPRITES.map((s, i) => new Promise(res => { const im = new Image(); im.onload = () => { TEAM[i].img = im; res(); }; im.onerror = res; im.src = s.src; })));
  buildBug(); buildBlower(); buildSanta(); buildLayers(); buildProps(); buildCover(); buildHowtoCards();
  state = 'splash';
}
window.__game = { get state() { return state; }, get actives() { return actives; }, get score() { return score; }, setTime(ms) { timeLeft = ms; } };
boot();
requestAnimationFrame(frame);
