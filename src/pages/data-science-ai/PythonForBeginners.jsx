import PythonHero from "../../components/data-science-ai/PythonHero";
import BackToTrack from "../../components/data-science-ai/BackToTrack";

const PythonForBeginners = () => {
  return (
    <>
    <BackToTrack />
      <PythonHero />

      <section className="python-introduction">
        <div className="section-container">
          <p className="section-tag">
            COURSE INTRODUCTION
          </p>

          <h2>Python for Beginners</h2>

          <p>
            This course introduces learners to Python programming
            from the ground up. You will learn programming
            fundamentals and apply them through practical exercises
            and hands-on labs.
          </p>
        </div>
      </section>

      {/* Detailed Syllabus */}
<section className="python-syllabus">
  <div className="section-container">

    <p className="section-tag">
      COURSE CURRICULUM
    </p>

    <h2>Detailed Syllabus</h2>

    <div className="syllabus-list">

      <div className="syllabus-item">
        <div className="syllabus-number">01</div>

        <div>
          <h3>Introduction to Python</h3>

          <p>
            Understanding Python, installing Python and setting
            up the development environment.
          </p>

          <ul>
            <li>Python overview and applications</li>
            <li>Installing Python and VS Code</li>
            <li>Running your first Python program</li>
            <li>Python syntax and indentation</li>
          </ul>
        </div>
      </div>

      <div className="syllabus-item">
        <div className="syllabus-number">02</div>

        <div>
          <h3>Variables & Data Types</h3>

          <p>
            Learn how Python stores and works with different
            types of information.
          </p>

          <ul>
            <li>Variables and constants</li>
            <li>Strings and numbers</li>
            <li>Lists, tuples and dictionaries</li>
            <li>Type conversion</li>
          </ul>
        </div>
      </div>

      <div className="syllabus-item">
        <div className="syllabus-number">03</div>

        <div>
          <h3>Operators & Expressions</h3>

          <p>
            Learn how to perform calculations and build
            logical expressions.
          </p>

          <ul>
            <li>Arithmetic operators</li>
            <li>Comparison operators</li>
            <li>Logical operators</li>
            <li>Assignment operators</li>
          </ul>
        </div>
      </div>

      <div className="syllabus-item">
        <div className="syllabus-number">04</div>

        <div>
          <h3>Conditional Statements</h3>

          <p>
            Learn how programs make decisions based on
            different conditions.
          </p>

          <ul>
            <li>if statements</li>
            <li>if-else statements</li>
            <li>elif statements</li>
            <li>Nested conditions</li>
          </ul>
        </div>
      </div>

      <div className="syllabus-item">
        <div className="syllabus-number">05</div>

        <div>
          <h3>Loops & Iteration</h3>

          <p>
            Learn how to repeat tasks efficiently using
            Python loops.
          </p>

          <ul>
            <li>for loops</li>
            <li>while loops</li>
            <li>break and continue</li>
            <li>Nested loops</li>
          </ul>
        </div>
      </div>

      <div className="syllabus-item">
        <div className="syllabus-number">06</div>

        <div>
          <h3>Functions</h3>

          <p>
            Learn how to organize reusable blocks of Python code.
          </p>

          <ul>
            <li>Defining functions</li>
            <li>Parameters and arguments</li>
            <li>Return values</li>
            <li>Lambda functions</li>
          </ul>
        </div>
      </div>

      <div className="syllabus-item">
        <div className="syllabus-number">07</div>

        <div>
          <h3>File Handling & Exceptions</h3>

          <p>
            Learn how Python works with files and handles
            unexpected errors.
          </p>

          <ul>
            <li>Reading files</li>
            <li>Writing files</li>
            <li>try and except</li>
            <li>Error handling</li>
          </ul>
        </div>
      </div>

      <div className="syllabus-item">
        <div className="syllabus-number">08</div>

        <div>
          <h3>Python Project</h3>

          <p>
            Apply the concepts learned throughout the course
            in a practical beginner-level project.
          </p>

          <ul>
            <li>Project planning</li>
            <li>Writing and organizing code</li>
            <li>Testing and debugging</li>
            <li>Project presentation</li>
          </ul>
        </div>
      </div>

    </div>
  </div>
</section>

{/* Hands-on Lab Requirements */}
<section className="python-labs">
  <div className="section-container">

    <p className="section-tag">
      PRACTICAL LEARNING
    </p>

    <h2>Hands-on Lab Requirements</h2>

    <p className="labs-intro">
      Students will complete practical exercises and
      mini-projects to apply the Python concepts covered
      throughout the course.
    </p>

    <div className="labs-grid">

      <div className="lab-card">
        <h3>Development Environment</h3>

        <ul>
          <li>Python 3.x installed</li>
          <li>VS Code or another Python IDE</li>
          <li>Python extension installed</li>
          <li>Terminal/command line access</li>
        </ul>
      </div>

      <div className="lab-card">
        <h3>Programming Exercises</h3>

        <ul>
          <li>Variables and data type exercises</li>
          <li>Conditional statement problems</li>
          <li>Loop-based programming tasks</li>
          <li>Function-based exercises</li>
        </ul>
      </div>

      <div className="lab-card">
        <h3>Practical Projects</h3>

        <ul>
          <li>Build a simple calculator</li>
          <li>Create a number guessing game</li>
          <li>Build a basic contact manager</li>
          <li>Complete a final Python mini-project</li>
        </ul>
      </div>

      <div className="lab-card">
        <h3>Submission Requirements</h3>

        <ul>
          <li>Organized Python source files</li>
          <li>Meaningful variable and function names</li>
          <li>Comments for important logic</li>
          <li>Project demonstration and explanation</li>
        </ul>
      </div>

    </div>
  </div>
</section>
    </>
  );
};

export default PythonForBeginners;