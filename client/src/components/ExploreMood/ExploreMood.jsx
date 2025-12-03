import React from 'react'
import './ExploreMood.css'
import { mood_list } from '../../assets/assets'

const ExploreMood = () => {
  return (
    <div className='explore-mood' id='explore-mood'> 
        <h1>気分で探す</h1>
        <p className="explore-mood-text">気分で探す今の気分にぴったりの料理を見つけて、あなただけの特別な食事をお楽しみください。</p>
        <div className="explore-mood-list">
            {mood_list.map((mood, index) => {
                return (
                    <div key={index} className="explore-mood-list-item">
                        <img src={mood.mood_image} alt={mood.mood_name} />
                        <p>{mood.mood_name}</p>
                    </div>
                )
            })}
        </div>
      
    </div>
  )
}

export default ExploreMood
