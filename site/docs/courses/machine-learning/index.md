---
id: index
slug: /machine-learning
title: "Machine Learning — Complete University Textbook"
description: "This textbook provides a rigorous, university-level introduction to the fundamental concepts, algorithms, and mathematical frameworks of machine learning"
---

# Machine Learning — Complete University Textbook

## Course Description

This textbook provides a rigorous, university-level introduction to the fundamental concepts, algorithms, and mathematical frameworks of machine learning. Students progress from core regression and classification techniques through advanced topics including ensemble methods, support vector machines, neural networks, unsupervised learning, and dimensionality reduction. Each chapter balances theoretical foundations with practical implementation insights.

The course emphasizes the systematic evaluation of models through cross-validation, performance metrics, and hyperparameter tuning. By the end of the curriculum, students will possess both the mathematical intuition and the applied skills necessary to select, train, evaluate, and deploy machine learning models for real-world problems.

## Prerequisites

- Multivariable calculus (derivatives, partial derivatives, gradients)
- Linear algebra (vectors, matrices, eigenvalues)
- Basic probability and statistics (distributions, expectation, variance)
- Proficiency in Python programming with NumPy

## Study Path

Chapters 1–3 establish the supervised learning paradigm through regression and probabilistic classification. Chapters 4–6 introduce more sophisticated models including decision trees, ensemble methods, and support vector machines. Chapter 7 covers neural networks, the foundation of modern deep learning. Chapters 8–9 explore unsupervised learning and dimensionality reduction. Chapter 10 concludes with model evaluation, selection, and the bias-variance tradeoff.

## Chapter Listing

| #  | Chapter | Topics |
|----|---------|--------|
| 01 | [Introduction to Machine Learning](01-introduction.md) | ML vs traditional programming, supervised/unsupervised/reinforcement learning, ML pipeline, generalization |
| 02 | [Linear Regression](02-linear-regression.md) | Simple & multiple linear regression, cost function (MSE), gradient descent, parameter optimization |
| 03 | [Logistic Regression](03-logistic-regression.md) | Classification, sigmoid function, cross-entropy loss, decision thresholds, probabilistic interpretation |
| 04 | [Decision Trees](04-decision-trees.md) | Tree structure, entropy & information gain, Gini impurity, ID3/CART algorithms, pruning, overfitting |
| 05 | [Ensemble Methods](05-ensemble-methods.md) | Bagging vs boosting, Random Forests, Gradient Boosting, AdaBoost, wisdom of the crowd |
| 06 | [Support Vector Machines](06-support-vector-machines.md) | Maximum margin hyperplane, support vectors, hard & soft margin, kernel trick, non-linear separation |
| 07 | [Neural Networks](07-neural-networks.md) | Perceptron, multi-layer perceptron, activation functions (ReLU, Sigmoid, Tanh), backpropagation |
| 08 | [Unsupervised Learning](08-unsupervised-learning.md) | K-means clustering, hierarchical clustering, dendrograms, clustering evaluation metrics |
| 09 | [Dimensionality Reduction](09-dimensionality-reduction.md) | Curse of dimensionality, PCA, explained variance ratio, feature extraction, preprocessing |
| 10 | [Model Selection and Evaluation](10-model-evaluation.md) | Bias-variance tradeoff, K-fold cross-validation, precision/recall/F1, ROC-AUC, hyperparameter tuning |

## Supplementary Resources

- *An Introduction to Statistical Learning* by James, Witten, Hastie & Tibshirani
- *Pattern Recognition and Machine Learning* by Christopher Bishop
- *The Elements of Statistical Learning* by Hastie, Tibshirani & Friedman
- Scikit-learn documentation and tutorials
- Kaggle competitions for applied practice


## Course practice checkpoint

A classifier has 90 correct predictions among 100 examples, all by predicting the majority class. Explain why the accuracy is misleading.

**Answer check.** The model never detects the minority class. Report class-wise precision and recall and compare with the majority-class baseline.
