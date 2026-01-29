import { useState, useEffect } from "react";
import { Calculator, IndianRupee } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const EMICalculatorPage = () => {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(9.5);
  const [tenure, setTenure] = useState(36);
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    calculateEMI();
  }, [loanAmount, interestRate, tenure]);

  const calculateEMI = () => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 12 / 100;
    const months = tenure;

    if (monthlyRate === 0) {
      setEmi(principal / months);
      setTotalInterest(0);
      setTotalAmount(principal);
      return;
    }

    const emiValue =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayment = emiValue * months;
    const interestPayment = totalPayment - principal;

    setEmi(Math.round(emiValue));
    setTotalInterest(Math.round(interestPayment));
    setTotalAmount(Math.round(totalPayment));
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const interestPercentage = totalAmount > 0 ? (totalInterest / totalAmount) * 100 : 0;
  const principalPercentage = 100 - interestPercentage;

  return (
    <MainLayout>
      {/* Header */}
      <div className="bg-primary py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-bold text-white">EMI Calculator</h1>
          <p className="text-white/70 mt-2">Calculate your monthly car loan EMI instantly</p>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Calculator Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Calculate Your EMI
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Loan Amount */}
              <div>
                <div className="flex justify-between mb-2">
                  <Label>Loan Amount</Label>
                  <div className="flex items-center gap-1">
                    <IndianRupee className="h-4 w-4" />
                    <Input
                      type="number"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-32 h-8 text-right"
                    />
                  </div>
                </div>
                <Slider
                  value={[loanAmount]}
                  onValueChange={([value]) => setLoanAmount(value)}
                  min={100000}
                  max={5000000}
                  step={10000}
                  className="mt-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>₹1 Lakh</span>
                  <span>₹50 Lakh</span>
                </div>
              </div>

              {/* Interest Rate */}
              <div>
                <div className="flex justify-between mb-2">
                  <Label>Interest Rate (% p.a.)</Label>
                  <Input
                    type="number"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    step={0.1}
                    className="w-24 h-8 text-right"
                  />
                </div>
                <Slider
                  value={[interestRate]}
                  onValueChange={([value]) => setInterestRate(value)}
                  min={5}
                  max={20}
                  step={0.1}
                  className="mt-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>5%</span>
                  <span>20%</span>
                </div>
              </div>

              {/* Tenure */}
              <div>
                <div className="flex justify-between mb-2">
                  <Label>Loan Tenure (Months)</Label>
                  <Input
                    type="number"
                    value={tenure}
                    onChange={(e) => setTenure(Number(e.target.value))}
                    className="w-24 h-8 text-right"
                  />
                </div>
                <Slider
                  value={[tenure]}
                  onValueChange={([value]) => setTenure(value)}
                  min={12}
                  max={84}
                  step={6}
                  className="mt-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>12 months</span>
                  <span>84 months</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="space-y-6">
            {/* EMI Display */}
            <Card className="bg-primary text-white">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-white/70 mb-2">Your Monthly EMI</p>
                  <div className="text-4xl md:text-5xl font-bold">
                    {formatCurrency(emi)}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Loan Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Principal Amount</span>
                  <span className="font-medium">{formatCurrency(loanAmount)}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Total Interest</span>
                  <span className="font-medium text-secondary">{formatCurrency(totalInterest)}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-semibold">Total Amount Payable</span>
                  <span className="font-bold text-lg">{formatCurrency(totalAmount)}</span>
                </div>

                {/* Visual Breakdown */}
                <div className="mt-6">
                  <div className="h-4 rounded-full overflow-hidden bg-muted flex">
                    <div
                      className="bg-primary h-full transition-all"
                      style={{ width: `${principalPercentage}%` }}
                    />
                    <div
                      className="bg-secondary h-full transition-all"
                      style={{ width: `${interestPercentage}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-2 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                      <span>Principal ({principalPercentage.toFixed(1)}%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-secondary" />
                      <span>Interest ({interestPercentage.toFixed(1)}%)</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <Card className="bg-muted/50">
              <CardContent className="pt-6 text-center">
                <p className="text-muted-foreground mb-4">
                  Ready to finance your car? Get in touch for best loan offers.
                </p>
                <Button asChild size="lg">
                  <a href="tel:+919876543210">Contact for Loan Assistance</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default EMICalculatorPage;
