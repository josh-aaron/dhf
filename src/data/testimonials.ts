// Client testimonials, word for word as Dylan sent them. Don't reword them.
// Names are first name and last initial only.
// `highlight` must be an exact piece of one paragraph. It stands out on the Testimonials
// page, and it is the quote shown on the home page for the clients in `featured`.
export interface Testimonial {
  name: string;
  /** Headline on the home page card, taken from what the client wrote. Only needed for `featured`. */
  result?: string;
  highlight: string;
  paragraphs: string[];
}

export const clientCount = 'over 200';

export const testimonials: Testimonial[] = [
  {
    name: 'CJ V.',
    result: '40 lbs lost',
    highlight:
      'Almost two years later, I’ve lost 40 lbs and dropped from a 36" pant size to a 30". At 50, I never imagined that was possible!',
    paragraphs: [
      'Before working with Dylan, I couldn’t stick to a plan. I dreaded the gym and despised lifting.',
      'Almost two years later, I’ve lost 40 lbs and dropped from a 36" pant size to a 30". At 50, I never imagined that was possible! Now, I genuinely enjoy lifting, and the confidence I’ve built carries over into my work and daily life.',
      'The biggest win, though, has been the mindset shift Dylan helped me develop. He taught me how to stop stressing over daily scale fluctuations, which finally allowed me to enjoy the process and stay consistent. Best of all, he showed me how to get results while still eating my favorite foods without ever feeling deprived.',
      'Dylan truly understands the “average Joe.” I’ve dealt with chronic back pain for years, and he tailors my programs around both my physical limitations and my home gym setup—keeping my back safe without sacrificing progress. His video check-ins are thorough, and his honest, actionable feedback is easy to apply right away.',
      'I plan to keep working with Dylan for the foreseeable future. It has easily been one of the best investments I’ve ever made in my health.',
    ],
  },
  {
    name: 'Madison G.',
    result: 'Confidence up',
    highlight:
      'The transformation has been so much more than physical and I started believing in what my body was capable of rather than focusing on what was holding me back.',
    paragraphs: [
      'I started working with Dylan in May 2025 after years of competing in triathlons and various endurance sports. Having been involved in sports and physical activities my whole life, I always felt strong, but honestly, I still felt stuck.',
      'Initially, I was nervous to jump into online coaching, but after our first consultation, I knew Dylan was going to be the perfect coach, despite not physically being in the same room. A year and a half later, I can confidently say Dylan is hands down the most encouraging, uplifting, and supportive coach I’ve ever worked with. He has this incredible ability to push you beyond what you think you can do while also understanding the very real demands of life outside of training.',
      'Over the course of our training together, the weight went down, muscles started forming, but even more importantly, my confidence went up, my overall performance improved, and my mindset completely shifted. The transformation has been so much more than physical and I started believing in what my body was capable of rather than focusing on what was holding me back.',
      'Through Dylan’s guidance, I’m now challenging myself in ways I never would have imagined before. I’m beyond grateful for his encouragement and support.',
    ],
  },
  {
    name: 'Alex M.',
    result: '15+ lbs of muscle',
    highlight:
      'In the year and a half that we’ve worked together, I’ve gained 15+ pounds of muscle, grown considerably stronger, and developed a much deeper understanding of fitness.',
    paragraphs: [
      'What initially drew me to Dylan was his emphasis on lifelong fitness. He understands that we all have busy lives and competing demands on our time, and he helps us focus on the things that will make a meaningful difference in our health and quality of life for decades to come.',
      'Having spent much of my life in competitive sports, I always appreciated the camaraderie of working with coaches and teammates. As work and family commitments made it increasingly difficult to get to the gym, I started working out at home. While that was ideal for my schedule, I missed the social aspect of training. Over time, my routine grew stale, and I found myself looking for a coach to offer some guidance, accountability, and encouragement.',
      'Dylan has exceeded my expectations. In the year and a half that we’ve worked together, I’ve gained 15+ pounds of muscle, grown considerably stronger, and developed a much deeper understanding of fitness.',
      'Despite working together entirely online, the coaching experience feels remarkably personal and I look forward to his weekly video check-ins. He is knowledgeable, thoughtful, responsive, and genuinely interested in my life beyond the gym. He’s a person of tremendous integrity who consistently delivers on what he promises. Dylan is an exceptional coach and an even better human being. I cannot recommend him highly enough.',
    ],
  },
  {
    name: 'Natalie A.',
    highlight:
      'Having someone in your corner to help you navigate the complexities and curve balls in life and keep you on the wagon is an absolute game changer and invaluable to me.',
    paragraphs: [
      'I followed Dylan for about a year before I reached out to him. There are so many trainers with so much information and it was important for me to find someone that would help me and not confuse or overwhelm me. All of his information was straight forward and used common sense - so I reached out. I’ve had him as a trainer for a year now and he has supported me through one of the busiest years of my life. As a result I’m the healthiest I have ever been. He’s so supportive, consistent, and clear. He provides guidance in a digestible manner and it’s taken so much mental load off my plate that I can focus into bettering myself just based on following his direction. He recently updated into using the app where everything is integrated and I have to think even less than I did before. I’m a year in and I feel like he’s taught me enough for me to go solo...but I don’t want to. Having someone in your corner to help you navigate the complexities and curve balls in life and keep you on the wagon is an absolute game changer and invaluable to me. I’ll be keeping him as long as he’ll let me!',
    ],
  },
  {
    name: 'Eric W.',
    highlight:
      'Fast forward 2 years later and I’m in the best shape of my life with only more growth to come.',
    paragraphs: [
      'Before I started working with Dylan, I had lost and regained the same 40 pounds about 4 times over the previous 14 years. I first found him on Instagram watching his content and talking honestly and openly about nutrition, fitness, and how the two interact with a refreshingly open mind. He didn’t list out “Foods that are keeping the weight on” or “5 reasons your workout routine sucks” or anything else that felt like a gimmick. He was real and honest and made me realize the goals I’d always had were more attainable that I ever thought possible. He never once made it seem like I couldn’t do this and that’s what led me to inquire about his online coaching.',
      'Fast forward 2 years later and I’m in the best shape of my life with only more growth to come. What I’ve enjoyed the most in working with Dylan is he never once made me feel bad about deviating from nutritional or fitness goals. He’s always advocated that I can keep going and get back on track as long as I don’t give up. And that’s what I’ve done. Anytime I’ve eaten more calories or missed a day or two of workouts, I’ve kept going and it’s made the difference. I couldn’t have done it without Dylan’s coaching and his encouragement that I am able to do so.',
      'As I go into my third year of working with Dylan I’m working towards what I’ve always wanted: building muscle mass. He helped me lose those 40 pounds again in the best way possible and I feel that it will stay off this time. Now I’m focused on adding muscle mass to my frame and with Dylan’s guidance I know I’ll be able to do it. He’s made the world of a difference in my fitness journey and I really wouldn’t be where I am today without it. He’s truly the best at this and I look forward to what we can do together going forward and how I’ll continue to see my body change.',
    ],
  },
  {
    name: 'Jim G.',
    highlight:
      'He helps me reach athletic goals and overcome medical hurdles with empathy, compassion, and just the right amount of encouragement when I need it.',
    paragraphs: [
      'Integrity, competence, empathy, and reliability.',
      'When I started with Dylan in May of 2024 at 57, I was honestly pretty skeptical. I’d never really enjoyed or connected with strength training, but I knew I needed a help to change my physique and lose weight.',
      'Dylan interviewed me and asked all the right questions, but more importantly, he really listened and built a program that set me up for success. I originally thought I’d stick with it for about six months, but two and a half years later, Dylan remains my training partner! He helps me reach athletic goals and overcome medical hurdles with empathy, compassion, and just the right amount of encouragement when I need it.',
      'I can’t wait to see what 2027 has in store for my training with Dylan :-)',
    ],
  },
  {
    name: 'George D.',
    highlight:
      'I’m not looking to become huge; I just want to feel capable and healthy in my daily life, and Dylan is setting me up with habits I can follow for the rest of my life.',
    paragraphs: [
      'I signed on as a remote client of Dylan’s at the beginning of 2026; I am in my early 60s and figured it was time for me to get back into strength training so I contacted Dylan to begin a workout and nutritional monitoring program.',
      'I asked Dylan to help me with two primary goals for this stage in my life: first, to build a habit of workouts to maintain bone density and resist the muscle loss that comes with aging; second, to lose some weight and maintain a nutrition plan to help me stay at a healthy weight. Dylan built a plan that fit my goals. I am noticeably stronger with around-the-house tasks (like putting my son’s big bike up on its hook in the garage). I’m not looking to become huge; I just want to feel capable and healthy in my daily life, and Dylan is setting me up with habits I can follow for the rest of my life.',
      'Dylan has been a fantastic coach, beyond my expectations, and I will renew with him for at least another year. He offers a well-organized system with great demonstration videos for every exercise and a training app that links to my nutrition tracking app and other health monitoring apps on my iPhone. But what I find more valuable about Dylan is his capabilities as a personalized coach for me.',
      'Dylan is excellent as a coach: he has a gentle way of motivating me to stay on program. One time I cut a workout short and felt bad about it; when I told Dylan, he explained why he structured the workouts the way he did, so I knew which parts to protect when time was short. His weekly check-ins, where I answer four questions and he replies with a short video, build his understanding of what I am going through. He uses that to offer just the right guidance for my specific situation. I have friends in their 60s and 70s who often complain that their coaches run one playbook for everyone, and it’s aimed at getting them too strong. Dylan recognizes that my needs are different: enough strength and balance to move smoothly through life.',
      'I never feel that Dylan is scolding me or judging me, and yet he finds a positive way for me to correct my behavior or help with motivation when I need it. I’ve been a leader of people for over 30 years and I rarely find the kind of humane yet strong leadership that I see in Dylan.',
      'The more feedback I give him about my workouts, the more precisely he adjusts my program and his guidance. Dylan is a coach who will always put more effort into me if I put effort into myself.',
      'I recommend Dylan without reservation.',
    ],
  },
];

// Shown on the home page, in this order. Three of similar length keep the cards even.
export const featured = ['Madison G.', 'CJ V.', 'Alex M.'].map((name) => {
  const match = testimonials.find((testimonial) => testimonial.name === name);
  if (!match) throw new Error(`No testimonial from "${name}"`);
  return match;
});
