import React, { Component } from 'react';
import imgCvxPng from '../logos/cvx.png';
import imgEthPng from '../logos/eth.png';
import imgAlusdSvg from '../logos/alusd.svg';
import imgCrvPng from '../logos/crv.png';
import imgAlethBlueSvg from '../logos/aleth_blue.svg';
import imgAlcxLogoPng from '../logos/alcx_logo.png';

export default class EarnConvex extends Component {

  constructor(props) {
    super(props);

    this.state = {
      aprLoading: true,
      aprDola: 0,
      aprFrax: 0,
      aprAlEth: 0,
      aprFrxEth: 0,
      aprPxEth: 0,
      aprAlcxFbp: 0
    }
  }

  componentDidMount(){
    this.getData();
  }
    
  parseResult(result){
    //console.log(result)
    let aprDola = result.apys["factory-stable-ng-320"].baseApy + result.apys["factory-stable-ng-320"].crvApy;
    let aprAlEth = result.apys["factory-stable-ng-36"].baseApy + result.apys["factory-stable-ng-36"].crvApy;
    let aprFrax = result.apys["factory-v2-147"].baseApy + result.apys["factory-v2-147"].crvApy;
    let aprFrxEth = result.apys["factory-v2-253"].baseApy + result.apys["factory-v2-253"].crvApy;
    let aprPxEth = result.apys["factory-stable-ng-268"].baseApy + result.apys["factory-stable-ng-268"].crvApy;
    let aprAlcxFbp = result.apys["factory-crypto-96"].baseApy + result.apys["factory-crypto-96"].crvApy;
    this.setState({ aprLoading: false, 
      aprDola: aprDola, 
      aprAlEth: aprAlEth, 
      aprFrax: aprFrax,
      aprFrxEth: aprFrxEth,
      aprPxEth: aprPxEth,
      aprAlcxFbp: aprAlcxFbp
    });
  }

  getData() {

    fetch("https://www.convexfinance.com/api/curve-apys")
      .then(res => res.json())
      .then(
        (result) => {
          this.parseResult(result)
          //console.log(result)
        },
        (error) => {
          console.log(error)
        }
      )
    }

  render() {
    return (
      <div>
        <div className="earn-yield-protocol-name">
            <img src={ imgCvxPng } alt="Convex logo" className="image" /> Convex
          </div>

          <div className="earn-yield-row">
            
            <div className="earn-yield-strat">
              alUSD-sDOLA
            </div>
            <div className="earn-yield-chain">
              <img src={ imgEthPng } alt="ETH logo" className="image" />
            </div>
            
            <div className="earn-yield-alasset">
              <img src={ imgAlusdSvg } alt="alUSD logo" className="image" />
            </div>
            <div className="earn-yield-reward">
              <img src={ imgCrvPng } alt="Curve logo" className="image" />
              <img src={ imgCvxPng } alt="Convex logo" className="image" />
            </div>
            <div className="earn-yield-yield">
              {this.state.aprLoading ? "0" : Math.round(this.state.aprDola*100)/100}%
            </div>
            <div className="earn-yield-link">
              <a href="https://curve.fi/dex/#/ethereum/pools/factory-stable-ng-320/deposit" target="_blank" rel="noreferrer">Deposit</a>
            </div>
          </div>

          <div className="earn-yield-row">
            
            <div className="earn-yield-strat">
              alUSD-FRAXBP
            </div>
            <div className="earn-yield-chain">
              <img src={ imgEthPng } alt="ETH logo" className="image" />
            </div>
            
            <div className="earn-yield-alasset">
              <img src={ imgAlusdSvg } alt="alUSD logo" className="image" />
            </div>
            <div className="earn-yield-reward">
              <img src={ imgCrvPng } alt="Curve logo" className="image" />
              <img src={ imgCvxPng } alt="Convex logo" className="image" />
            </div>
            <div className="earn-yield-yield">
              {this.state.aprLoading ? "0" : Math.round(this.state.aprFrax*100)/100}%
            </div>
            <div className="earn-yield-link">
              <a href="https://curve.fi/#/ethereum/pools/factory-v2-147/deposit" target="_blank" rel="noreferrer">Deposit</a>
            </div>
          </div>
          
          <div className="earn-yield-row">
            
            <div className="earn-yield-strat">
              alETH-WETH
            </div>
            <div className="earn-yield-chain">
              <img src={ imgEthPng } alt="ETH logo" className="image" />
            </div>
            
            <div className="earn-yield-alasset">
              <img src={ imgAlethBlueSvg } alt="alETH logo" className="image" />
            </div>
            <div className="earn-yield-reward">
              <img src={ imgCrvPng } alt="Curve logo" className="image" />
              <img src={ imgCvxPng } alt="Convex logo" className="image" />
            </div>
            <div className="earn-yield-yield">
              {this.state.aprLoading ? "0" : Math.round(this.state.aprAlEth*100)/100}%
            </div>
            <div className="earn-yield-link">
              <a href="https://curve.fi/#/ethereum/pools/factory-stable-ng-36/deposit" target="_blank" rel="noreferrer">Deposit</a>
            </div>
          </div>

          <div className="earn-yield-row">
            
            <div className="earn-yield-strat">
              alETH-frxETH
            </div>
            <div className="earn-yield-chain">
              <img src={ imgEthPng } alt="ETH logo" className="image" />
            </div>
            
            <div className="earn-yield-alasset">
              <img src={ imgAlethBlueSvg } alt="alETH logo" className="image" />
            </div>
            <div className="earn-yield-reward">
              <img src={ imgCrvPng } alt="Curve logo" className="image" />
              <img src={ imgCvxPng } alt="Convex logo" className="image" />
            </div>
            <div className="earn-yield-yield">
              {this.state.aprLoading ? "0" : Math.round(this.state.aprFrxEth*100)/100}%
            </div>
            <div className="earn-yield-link">
              <a href="https://curve.fi/#/ethereum/pools/factory-v2-253/deposit" target="_blank" rel="noreferrer">Deposit</a>
            </div>
          </div>

          <div className="earn-yield-row">
            
            <div className="earn-yield-strat">
              alETH-pxETH
            </div>
            <div className="earn-yield-chain">
              <img src={ imgEthPng } alt="ETH logo" className="image" />
            </div>
            
            <div className="earn-yield-alasset">
              <img src={ imgAlethBlueSvg } alt="alETH logo" className="image" />
            </div>
            <div className="earn-yield-reward">
              <img src={ imgCrvPng } alt="Curve logo" className="image" />
              <img src={ imgCvxPng } alt="Convex logo" className="image" />
            </div>
            <div className="earn-yield-yield">
              {this.state.aprLoading ? "0" : Math.round(this.state.aprPxEth*100)/100}%
            </div>
            <div className="earn-yield-link">
              <a href="https://curve.fi/dex/#/ethereum/pools/factory-stable-ng-268/deposit" target="_blank" rel="noreferrer">Deposit</a>
            </div>
          </div>

          <div className="earn-yield-row">
            
            <div className="earn-yield-strat">
              ALCX-FRAXBP
            </div>
            <div className="earn-yield-chain">
              <img src={ imgEthPng } alt="ETH logo" className="image" />
            </div>
            
            <div className="earn-yield-alasset">
              <img src={ imgAlcxLogoPng } alt="ALCX logo" className="image" />
            </div>
            <div className="earn-yield-reward">
              <img src={ imgCrvPng } alt="Curve logo" className="image" />
              <img src={ imgCvxPng } alt="Convex logo" className="image" />
            </div>
            <div className="earn-yield-yield">
              {this.state.aprLoading ? "0" : Math.round(this.state.aprAlcxFbp*100)/100}%
            </div>
            <div className="earn-yield-link">
              <a href="https://curve.fi/#/ethereum/pools/factory-crypto-96/deposit" target="_blank" rel="noreferrer">Deposit</a>
            </div>
          </div>
      </div>);
  }
}