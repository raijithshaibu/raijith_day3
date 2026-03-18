import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-courses',
  imports: [],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
  courses=[
    {id:1,
      title:'python',
      description:'Python course teaches students the basics of programming using Python, helping them develop problem-solving skills and build simple applications and real-world projects..'
    , image:'c2.jpg'
    },
    {id:2,
      title:'c++',
      description:'The C++ course teaches students the fundamentals of programming and object-oriented concepts such as classes, objects, and functions to build efficient and powerful software applications.'
    , image:'c3.jpg'
    }
    ,
    {id:3,
      title:'java',
      description:'The Java course teaches students the fundamentals of programming and object-oriented concepts such as classes, objects, and functions to build efficient and powerful software applications.'
    , image:'c4.jpg'
    },
    {id:4,
      title:'ethical hacking',
      description:'The Ethical Hacking course teaches students the fundamentals of cybersecurity and penetration testing techniques to identify and mitigate vulnerabilities in computer systems.'
    , image:'c5.jpg'
    }
    ,
    {id:5,
      title:'sql',
      description:'The SQL course teaches students the fundamentals of database management and query language to retrieve and manipulate data in relational databases.'
    , image:'c7.jpg'
    }
    ,
    {id:6,
      title:'html',
      description:'The HTML course teaches students the fundamentals of web development and how to create structured and semantic web pages.'
    , image:'c6.jpg'
    },
    {id:7,
      title:'Ai',
      description:'The AI course teaches students the fundamentals of artificial intelligence and machine learning to build intelligent systems.'
    , image:'c9.jpg'
    },
    {id:8,
      title:'dbms',
      description:'The DBMS course teaches students the fundamentals of database management systems and how to design and implement efficient database solutions.'
    , image:'c8.jpg'
    }
    ,
    {id:9,
      title:'cyber security',
      description:'The Cyber Security course teaches students the fundamentals of protecting computer systems and networks from digital threats and attacks.'
    , image:'c1.jpg'
    }
    
    
  ]
}
