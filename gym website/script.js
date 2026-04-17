function showInfo(type) {
  const box = document.getElementById("box");

  const data = {
    physical: `
💪 Physical Health Benefits:

• Builds strong muscles and increases strength  
• Improves stamina and endurance  
• Helps fat loss and body toning  
• Improves posture and reduces pain  
• Boosts immunity and energy levels  
• Increases flexibility and mobility  
• Enhances athletic performance  
• Supports healthy weight management  
• Improves daily performance  
• Builds a confident lifestyle
    `,

    mental: `
🧠 Mental Health Benefits:

• Reduces stress and anxiety  
• Improves mood and positivity  
• Boosts focus and concentration  
• Improves sleep quality  
• Increases self-confidence  
• Reduces mental fatigue  
• Builds emotional strength  
• Improves discipline  
• Encourages positive thinking  
• Creates mental balance
    `,

    equipment: `
🏋️ Equipment Benefits:

• Modern strength training machines  
• Safe workout environment  
• Targets all muscle groups  
• Beginner to advanced support  
• Reduces injury risk  
• Free weights for natural growth  
• Cardio machines for fat loss  
• Professional gym setup  
• Efficient training system  
• Better workout results
    `,

    motivation: `
🔥 Motivation Benefits:

• Builds discipline and routine  
• Surrounds you with fitness people  
• Keeps you consistent  
• Personal trainer guidance  
• Progress tracking system  
• Goal-based training  
• Removes laziness  
• High energy environment  
• Mental toughness growth  
• Long-term transformation
    `
  };

  box.innerHTML = data[type];
}