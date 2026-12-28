Pod::Spec.new do |s|
  s.name           = 'HelpoviPush'
  s.version        = '1.0.0'
  s.summary        = 'The keys an iPhone reads its encrypted notes with'
  s.author         = 'Helpovi'
  s.homepage       = 'https://github.com/helpovi/helpovi'
  s.license        = 'PolyForm-Noncommercial-1.0.0'
  s.platforms      = { :ios => '16.4' }
  s.source         = { git: '' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'

  s.source_files = '**/*.swift'
end
