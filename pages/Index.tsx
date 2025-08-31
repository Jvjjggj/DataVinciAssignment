import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Info,
  Plus,
  Minus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";

export default function Index() {
  const [selectedVariant, setSelectedVariant] = useState("125g");
  const [quantity, setQuantity] = useState(1);
  const [paymentOption, setPaymentOption] = useState("one-time");
  const [showTooltip, setShowTooltip] = useState(false);

  const variants = [
    { size: "125g", weight: "4.4oz", selected: true },
    { size: "250g", weight: "8.8oz", selected: false },
    { size: "500g", weight: "17.6oz", selected: false },
    { size: "1kg", weight: "35.2oz", selected: false },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left column - Product Images */}
          <div className="space-y-6">
            {/* Main product image with decorative elements */}
            <div className="relative">
              <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden relative">
                {/* Purple decorative shapes */}
                <div className="absolute inset-0">
                  <div className="absolute top-4 left-8 w-32 h-40 bg-gradient-to-br from-purple-primary to-purple-secondary rounded-full transform rotate-12 opacity-80"></div>
                  <div className="absolute top-16 right-12 w-24 h-32 bg-gradient-to-br from-purple-secondary to-purple-accent rounded-full transform -rotate-12 opacity-70"></div>
                  <div className="absolute bottom-12 left-16 w-28 h-36 bg-gradient-to-br from-purple-accent to-purple-secondary rounded-full transform rotate-45 opacity-60"></div>
                  <div className="absolute bottom-8 right-8 w-20 h-28 bg-gradient-to-br from-purple-primary to-purple-accent rounded-full transform -rotate-30 opacity-50"></div>
                </div>

                {/* Product image */}
                <div className="relative z-10 flex items-center justify-center h-full p-8">
                  <div className="bg-gray-900 rounded-lg p-4 max-w-xs">
                    <div className="bg-purple-primary text-white text-center py-8 px-6 rounded-lg">
                      <div className="text-xs mb-2 opacity-80">
                        NEW ZEALAND HONEY CO.
                      </div>
                      <div className="text-orange-primary text-lg font-bold mb-1">
                        MANUKA
                      </div>
                      <div className="text-xs mb-2">RAW MANUKA HONEY</div>
                      <div className="text-2xl font-bold">24+ | 1122+</div>
                      <div className="text-xs mt-2 opacity-80">
                        NET WT 4.4 OZ (125G)
                      </div>
                    </div>
                  </div>
                </div>

                {/* Navigation arrows */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Thumbnail images */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((_, index) => (
                <div
                  key={index}
                  className="aspect-square bg-gray-100 rounded-lg border-2 border-transparent hover:border-orange-primary cursor-pointer"
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-12 h-16 bg-purple-primary rounded opacity-60"></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Lifestyle images */}
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4, 5, 6].map((_, index) => (
                <div
                  key={index}
                  className="aspect-video bg-gray-100 rounded-lg overflow-hidden"
                >
                  <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column - Product Details */}
          <div className="space-y-6">
            {/* Product title and rating */}
            <div>
              <h1 className="text-3xl lg:text-4xl font-light text-gray-900 mb-2">
                Manuka Honey
              </h1>
              <h2 className="text-3xl lg:text-4xl font-light text-gray-900 mb-1">
                UMF™ 24+
              </h2>
              <h3 className="text-2xl lg:text-3xl font-light text-gray-900 mb-4">
                MGO 1122+
              </h3>

              {/* UMF/MGO info button */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-600 p-0 h-auto font-normal"
                  onClick={() => setShowTooltip(!showTooltip)}
                >
                  <Info className="h-4 w-4 mr-1" />
                  What is UMF and MGO?
                </Button>

                {/* Tooltip content */}
                {showTooltip && (
                  <div className="absolute top-8 left-0 bg-white border border-gray-200 rounded-lg p-4 shadow-lg z-20 w-80">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">
                          UMF is the strength and purity rating of Manuka honey.
                        </h4>
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-orange-500 font-medium">
                            10+
                          </span>
                          <span className="text-red-500 font-medium">15+</span>
                          <span className="text-pink-500 font-medium">20+</span>
                          <span className="text-purple-500 font-medium">
                            24+
                          </span>
                          <span className="text-blue-500 font-medium">26+</span>
                          <span className="text-green-500 font-medium">
                            28+
                          </span>
                          <span className="text-indigo-500 font-medium">
                            30+
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          The higher the number, the greater the potency and
                          rarity of Manuka honey.
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">
                          MGO is the key natural compound that gives Manuka
                          honey its special antibacterial strength.
                        </h4>
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-orange-500 font-medium">
                            263+
                          </span>
                          <span className="text-red-500 font-medium">514+</span>
                          <span className="text-pink-500 font-medium">
                            829+
                          </span>
                          <span className="text-purple-500 font-medium">
                            1122+
                          </span>
                          <span className="text-blue-500 font-medium">
                            1282+
                          </span>
                          <span className="text-green-500 font-medium">
                            1450+
                          </span>
                          <span className="text-indigo-500 font-medium">
                            1620+
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          The higher the number, the higher the antibacterial
                          properties in the honey.
                        </p>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-gray-600"
                        onClick={() => setShowTooltip(false)}
                      >
                        Close
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-2 mt-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">623 REVIEWS</span>
              </div>

              {/* Subtitle */}
              <h4 className="text-lg font-medium text-gray-700 mt-4">
                The Optimiser
              </h4>
            </div>

            {/* Product description */}
            <div className="text-gray-600 leading-relaxed">
              <p>
                For those times in life when quality comes first. This pure
                UMF™ 24+ Manuka Honey is powerfully active, sourced from wild
                and rugged locations around Aotearoa New Zealand and great for
                almost all uses. It has a full, delicious flavour and your body
                will love you for it.
              </p>
            </div>

            {/* Certification badges */}
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4, 5, 6].map((_, index) => (
                <div
                  key={index}
                  className="w-12 h-12 bg-gray-100 rounded-full"
                ></div>
              ))}
            </div>

            {/* Size selector */}
            <div>
              <h5 className="text-sm font-medium text-gray-900 mb-3">
                SIZE (SELECT ONE)
              </h5>
              <div className="text-sm text-gray-600 mb-4">
                Variant: {selectedVariant} | 4.4oz
              </div>

              <div className="grid grid-cols-3 gap-3">
                {variants.map((variant, index) => (
                  <div
                    key={index}
                    className={`aspect-square border-2 rounded-lg cursor-pointer flex flex-col items-center justify-center ${
                      selectedVariant === variant.size
                        ? "border-orange-primary bg-orange-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setSelectedVariant(variant.size)}
                  >
                    <div className="w-8 h-12 bg-purple-primary rounded mb-2"></div>
                    <div className="text-xs text-center">
                      <div className="font-medium">{variant.size}</div>
                      <div className="text-gray-500">{variant.weight}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment options */}
            <div>
              <h5 className="text-sm font-medium text-gray-900 mb-3">
                PAYMENT OPTIONS (SELECT ONE)
              </h5>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant={paymentOption === "one-time" ? "default" : "outline"}
                  className={`h-auto py-4 ${
                    paymentOption === "one-time"
                      ? "bg-orange-primary hover:bg-orange-secondary text-white"
                      : "border-gray-200 text-gray-700"
                  }`}
                  onClick={() => setPaymentOption("one-time")}
                >
                  <div className="text-center">
                    <div className="font-medium">One-time</div>
                    <div className="text-sm opacity-80">Purchase</div>
                  </div>
                </Button>

                <Button
                  variant={
                    paymentOption === "subscribe" ? "default" : "outline"
                  }
                  className={`h-auto py-4 ${
                    paymentOption === "subscribe"
                      ? "bg-orange-primary hover:bg-orange-secondary text-white"
                      : "border-gray-200 text-gray-700"
                  }`}
                  onClick={() => setPaymentOption("subscribe")}
                >
                  <div className="text-center">
                    <div className="font-medium">Subscribe & save</div>
                    <div className="text-sm opacity-80">20%</div>
                  </div>
                </Button>
              </div>

              <div className="flex items-center space-x-2 mt-2">
                <Info className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">
                  What is a Subscription?
                </span>
              </div>
            </div>

            {/* Quantity selector */}
            <div>
              <h5 className="text-sm font-medium text-gray-900 mb-3">
                SELECT QUANTITY
              </h5>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-16 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Add to cart */}
            <Button
              className="w-full bg-gray-900 hover:bg-gray-800 text-white py-4 text-lg font-medium"
              size="lg"
            >
              ADD TO CART
            </Button>

            {/* Bundle section */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h5 className="text-lg font-medium text-gray-900">
                  Beauty Bundle
                </h5>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex space-x-2">
                  <div className="w-12 h-16 bg-purple-primary rounded"></div>
                  <Plus className="h-4 w-4 text-gray-400 self-center" />
                  <div className="w-12 h-16 bg-purple-secondary rounded"></div>
                  <Plus className="h-4 w-4 text-gray-400 self-center" />
                  <div className="w-12 h-16 bg-orange-primary rounded"></div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div>
                  <div className="text-sm text-gray-500 line-through">
                    $478.26 USD
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    $430.86 USD
                  </div>
                  <div className="text-sm text-green-600">Save 10%</div>
                </div>
                <Button className="bg-gray-900 hover:bg-gray-800 text-white">
                  ADD BUNDLE TO CART
                </Button>
              </div>
            </div>

            {/* Delivery info */}
            <div className="space-y-4 text-sm text-gray-600">
              <div>
                <div className="font-medium text-gray-900">DELIVERY</div>
                <div>FREE DELIVERY ON ORDERS OVER $50</div>
              </div>

              <div>
                <div className="font-medium text-gray-900">AFTER PAY</div>
                <div>or 4 interest-free payments of $13.97 with Afterpay</div>
              </div>

              <div>
                <div className="font-medium text-gray-900">
                  ESTIMATED DELIVERY DATE:
                </div>
                <div>Jun 9 - Jun 13 for</div>
              </div>
            </div>

            {/* UMF Scale */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h5 className="text-sm font-medium text-gray-900 mb-4">
                UMF™ SCALE
              </h5>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-xs text-gray-500">UMF™ 10+</span>
                <span className="text-xs text-gray-500">UMF™ 15+</span>
                <span className="text-xs text-gray-500">UMF™ 20+</span>
                <span className="text-xs font-medium text-purple-600 bg-purple-100 px-2 py-1 rounded">
                  UMF™ 24+
                </span>
                <span className="text-xs text-gray-500">UMF™ 26+</span>
                <span className="text-xs text-gray-500">UMF™ 28+</span>
                <span className="text-xs text-gray-500">UMF™ 30+</span>
              </div>

              <div className="mt-4">
                <h6 className="text-sm font-medium text-gray-900 mb-2">
                  TASTE PROFILE
                </h6>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Clean & Intense</span>
                  <div className="flex-1 mx-4 h-2 bg-gray-200 rounded-full relative">
                    <div className="absolute right-6 top-0 w-4 h-4 bg-gray-800 rounded-full transform -translate-y-1"></div>
                  </div>
                  <span className="text-xs text-gray-600">Bold & Intense</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
